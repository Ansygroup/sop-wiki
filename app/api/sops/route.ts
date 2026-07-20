import { NextResponse } from "next/server";
import { categories, sops } from "../../../lib/sops";

// Server-side gate. Real keys live in Vercel env, never in the client bundle.
const OPS_KEY = process.env.OPS_KEY || "ansy-ops-dev";
const GH_TOKEN = process.env.GH_TOKEN || "";
const REPO = "Ansygroup/sop-wiki";
const PATH = "lib/sops.ts";
const BRANCH = "main";

function authFail() {
  return NextResponse.json({ error: "unauthorized" }, { status: 401 });
}

export async function GET(req: Request) {
  if (req.headers.get("x-ops-key") !== OPS_KEY) return authFail();
  return NextResponse.json({ categories, sops });
}

// Write the edited store back to lib/sops.ts via the GitHub Git Data API,
// then commit to main. Vercel auto-deploys on push.
export async function PUT(req: Request) {
  if (req.headers.get("x-ops-key") !== OPS_KEY) return authFail();
  if (!GH_TOKEN) return NextResponse.json({ error: "no gh token" }, { status: 500 });

  let body: { categories?: unknown; sops?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }
  if (!body.categories || !body.sops) {
    return NextResponse.json({ error: "bad shape" }, { status: 400 });
  }

  const ts = storeToTs(body as { categories: any[]; sops: any[] });
  const content = Buffer.from(ts).toString("base64");

  const api = "https://api.github.com";
  const headers = {
    Authorization: `Bearer ${GH_TOKEN}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "User-Agent": "ansy-ops-wiki",
  };

  try {
    // 1. get the current ref + blob sha for lib/sops.ts
    const refRes = await fetch(`${api}/repos/${REPO}/git/refs/heads/${BRANCH}`, {
      headers,
    });
    if (!refRes.ok) return NextResponse.json({ error: "ref failed" }, { status: 502 });
    const ref = await refRes.json();
    const baseSha = ref.object.sha;

    const fileRes = await fetch(
      `${api}/repos/${REPO}/contents/${PATH}?ref=${BRANCH}`,
      { headers }
    );
    const fileJson = fileRes.ok ? await fileRes.json() : null;
    const fileSha = fileJson?.sha;

    // 2. create a blob
    const blobRes = await fetch(`${api}/repos/${REPO}/git/blobs`, {
      method: "POST",
      headers,
      body: JSON.stringify({ content, encoding: "base64" }),
    });
    if (!blobRes.ok) return NextResponse.json({ error: "blob failed" }, { status: 502 });
    const blob = await blobRes.json();

    // 3. get the base tree, create a new tree with the updated file
    const baseRes = await fetch(`${api}/repos/${REPO}/git/commits/${baseSha}`, {
      headers,
    });
    const base = await baseRes.json();
    const treeRes = await fetch(`${api}/repos/${REPO}/git/trees`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        base_tree: base.tree.sha,
        tree: [{ path: PATH, mode: "100644", type: "blob", sha: blob.sha }],
      }),
    });
    if (!treeRes.ok) return NextResponse.json({ error: "tree failed" }, { status: 502 });
    const tree = await treeRes.json();

    // 4. create a commit
    const commitRes = await fetch(`${api}/repos/${REPO}/git/commits`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        message: "chore: update SOPs via wiki editor",
        tree: tree.sha,
        parents: [baseSha],
      }),
    });
    if (!commitRes.ok) return NextResponse.json({ error: "commit failed" }, { status: 502 });
    const commit = await commitRes.json();

    // 5. update the ref
    const updRes = await fetch(`${api}/repos/${REPO}/git/refs/heads/${BRANCH}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ sha: commit.sha, force: false }),
    });
    if (!updRes.ok) return NextResponse.json({ error: "ref update failed" }, { status: 502 });

    return NextResponse.json({ ok: true, commit: commit.sha });
  } catch (e) {
    return NextResponse.json({ error: "github error", detail: String(e) }, { status: 500 });
  }
}

function q(v: string): string {
  return JSON.stringify(v);
}

function storeToTs(store: { categories: any[]; sops: any[] }): string {
  const cats = store.categories
    .map(
      (c) =>
        `  {\n    slug: ${q(c.slug)},\n    title: ${q(c.title)},\n    blurb: ${q(c.blurb)},\n  },`
    )
    .join("\n");

  const sops = store.sops
    .map((sop) => {
      const steps = (sop.steps || [])
        .filter((st: any) => (st.title || "").trim() || (st.detail || "").trim())
        .map(
          (st: any) => `      { title: ${q(st.title)}, detail: ${q(st.detail)} }`
        )
        .join(",\n");
      const kpis = (sop.kpis || [])
        .map((k: string) => k.trim())
        .filter(Boolean)
        .map((k: string) => `      ${q(k)},`)
        .join("\n");
      return `  {\n    slug: ${q(sop.slug)},\n    title: ${q(sop.title)},\n    category: ${q(
        sop.category
      )},\n    owner: ${q(sop.owner)},\n    cadence: ${q(sop.cadence)},\n    summary: ${q(
        sop.summary
      )},\n    steps: [\n${steps}\n    ],\n    kpis: [\n${kpis}\n    ],\n  },`;
    })
    .join("\n");

  return `export type Step = {
  title: string;
  detail: string;
};

export type Sop = {
  slug: string;
  title: string;
  category: string;
  owner: string;
  cadence: string;
  summary: string;
  steps: Step[];
  kpis?: string[];
};

export type Category = {
  slug: string;
  title: string;
  blurb: string;
};

export const categories: Category[] = [
${cats}
];

export const sops: Sop[] = [
${sops}
];
`;
}

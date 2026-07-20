import { NextResponse } from "next/server";
import { categories, sops } from "@/lib/sops";

// Server-side gate. The real key lives in VERCEL env (OPS_KEY), never in the client bundle.
const OPS_KEY = process.env.OPS_KEY || "ansy-ops-dev";

export async function GET(req: Request) {
  const key = req.headers.get("x-ops-key") || "";
  if (key !== OPS_KEY) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ categories, sops });
}

export async function POST(req: Request) {
  const key = req.headers.get("x-ops-key") || "";
  if (key !== OPS_KEY) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  // Echo back the same shape so the client can persist locally after a successful unlock.
  try {
    const body = await req.json();
    if (!body.categories || !body.sops) {
      return NextResponse.json({ error: "bad shape" }, { status: 400 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }
}

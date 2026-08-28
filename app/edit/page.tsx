"use client";

import { useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import { useStore, exportJson, exportTsSource, fetchStore, type Store } from "@/lib/store";
import type { Sop, Category } from "@/lib/sops";

const EMPTY: Sop = {
  slug: "",
  title: "",
  category: "",
  owner: "",
  cadence: "",
  summary: "",
  steps: [{ title: "", detail: "" }],
  kpis: [""],
};

export default function EditPage() {
  const { store, setStore, hydrated, reset } = useStore();
  const [locked, setLocked] = useState(true);
  const [pass, setPass] = useState("");
  const [editing, setEditing] = useState<Sop | null>(null);
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState("");
  const [msg, setMsg] = useState("");

  function flash(m: string) {
    setMsg(m);
    setTimeout(() => setMsg(""), 2500);
  }

  function unlock() {
    if (!pass.trim()) {
      flash("Enter the passphrase.");
      return;
    }
    fetchStore(pass)
      .then((data) => {
        setStore(data);
        setLocked(false);
        setPass("");
      })
      .catch(() => flash("Wrong passphrase."));
  }

  function newSop() {
    setEditing({ ...EMPTY, slug: "new-" + Date.now().toString(36) });
  }

  function save(s: Sop) {
    if (!s.title.trim() || !s.category) {
      flash("Title and category are required.");
      return;
    }
    const clean: Sop = {
      ...s,
      title: s.title.trim(),
      slug: s.slug.trim() || s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      steps: s.steps.filter((st) => st.title.trim() || st.detail.trim()),
      kpis: (s.kpis || []).map((k) => k.trim()).filter(Boolean),
    };
    const exists = store.sops.findIndex((x) => x.slug === clean.slug);
    let next: Store;
    if (exists >= 0) {
      next = { ...store, sops: store.sops.map((x) => (x.slug === clean.slug ? clean : x)) };
    } else {
      next = { ...store, sops: [...store.sops, clean] };
    }
    setStore(next);
    setEditing(null);
    writeBack(next);
    flash(exists >= 0 ? "Updated." : "Created.");
  }

  function del(slug: string) {
    if (!confirm("Delete this SOP?")) return;
    const next: Store = { ...store, sops: store.sops.filter((x) => x.slug !== slug) };
    setStore(next);
    writeBack(next);
    flash("Deleted.");
  }

  async function writeBack(next: Store) {
    try {
      const res = await fetch("/api/sops", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-ops-key": pass || "" },
        body: JSON.stringify(next),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        flash("Save failed: " + (j.error || res.status));
        return;
      }
      flash("Saved & deployed.");
    } catch {
      flash("Network error saving.");
    }
  }

  function doImport() {
    try {
      const parsed = JSON.parse(importText) as Store;
      if (!parsed.sops || !parsed.categories) throw new Error("bad shape");
      setStore(parsed);
      setShowImport(false);
      setImportText("");
      flash("Imported.");
    } catch {
      flash("Invalid JSON.");
    }
  }

  function download() {
    const blob = new Blob([exportJson(store)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sop-wiki.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!hydrated) {
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 bg-grid">
          <div className="mx-auto max-w-4xl px-6 py-16 text-stone">Loading editor…</div>
        </main>
      </div>
    );
  }

  if (locked) {
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 bg-grid">
          <div className="mx-auto flex max-w-sm flex-col items-center px-6 py-32">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-stone">Locked</div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-ink">Editor access</h1>
            <p className="mt-2 text-center text-sm text-ink/60">
              Enter the passphrase to edit SOPs.
            </p>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && unlock()}
              placeholder="passphrase"
              className="mt-5 w-full rounded-lg border border-stone/40 bg-white px-4 py-3 text-center text-sm outline-none focus:border-sage focus:ring-2 focus:ring-sage/40"
            />
            <button
              onClick={unlock}
              className="mt-3 w-full rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/90"
            >
              Unlock
            </button>
            {msg && <div className="mt-3 text-sm font-medium text-ink">{msg}</div>}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 bg-grid">
        <div className="mx-auto max-w-4xl px-6 py-12 lg:px-12">
          <Link href="/" className="text-sm text-stone transition hover:text-ink">
            ← All SOPs
          </Link>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-ink">Edit SOPs</h1>
              <p className="mt-1 text-sm text-ink/60">
                Changes save to the repo and auto-deploy — the live site reflects your edits within a minute. Use Export JSON as a local backup.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={download} className="rounded-full border border-stone/40 px-4 py-2 text-sm font-medium text-ink transition hover:bg-sage/30">
                Export JSON
              </button>
              <button onClick={() => setShowImport(true)} className="rounded-full border border-stone/40 px-4 py-2 text-sm font-medium text-ink transition hover:bg-sage/30">
                Import JSON
              </button>
              <button onClick={reset} className="rounded-full border border-stone/40 px-4 py-2 text-sm font-medium text-ink transition hover:bg-sage/30">
                Reset
              </button>
              <button onClick={newSop} className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink/90">
                + New SOP
              </button>
            </div>
          </div>

          {msg && (
            <div className="mt-4 rounded-lg bg-sage/40 px-4 py-2 text-sm font-medium text-ink">
              {msg}
            </div>
          )}

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {store.sops.map((s) => (
              <div key={s.slug} className="flex items-center justify-between rounded-2xl border border-stone/25 bg-white p-4 shadow-soft">
                <div className="min-w-0">
                  <div className="truncate font-semibold text-ink">{s.title}</div>
                  <div className="text-xs text-stone">{s.category}</div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => setEditing(s)} className="rounded-lg border border-stone/40 px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-sage/30">
                    Edit
                  </button>
                  <button onClick={() => del(s.slug)} className="rounded-lg border border-stone/40 px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-stone/20">
                    Del
                  </button>
                </div>
              </div>
            ))}
          </div>

          {showImport && (
            <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/40 p-4">
              <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-soft">
                <h3 className="font-bold text-ink">Import JSON</h3>
                <p className="mt-1 text-sm text-ink/60">Paste a previously exported sop-wiki.json.</p>
                <textarea
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  rows={8}
                  className="mt-3 w-full rounded-lg border border-stone/40 p-3 font-mono text-xs outline-none focus:border-sage"
                  placeholder='{"sops":[...],"categories":[...]}'
                />
                <div className="mt-4 flex justify-end gap-2">
                  <button onClick={() => setShowImport(false)} className="rounded-lg px-4 py-2 text-sm text-ink/70 hover:bg-mist">
                    Cancel
                  </button>
                  <button onClick={doImport} className="rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-ink/90">
                    Import
                  </button>
                </div>
              </div>
            </div>
          )}

          {editing && (
            <SopForm
              initial={editing}
              categories={store.categories}
              onCancel={() => setEditing(null)}
              onSave={save}
            />
          )}
        </div>
      </main>
    </div>
  );
}

function SopForm({
  initial,
  categories,
  onCancel,
  onSave,
}: {
  initial: Sop;
  categories: Category[];
  onCancel: () => void;
  onSave: (s: Sop) => void;
}) {
  const [s, setS] = useState<Sop>(initial);

  function set<K extends keyof Sop>(k: K, v: Sop[K]) {
    setS((p) => ({ ...p, [k]: v }));
  }
  function setStep(i: number, k: "title" | "detail", v: string) {
    setS((p) => ({ ...p, steps: p.steps.map((st, j) => (j === i ? { ...st, [k]: v } : st)) }));
  }
  function addStep() {
    setS((p) => ({ ...p, steps: [...p.steps, { title: "", detail: "" }] }));
  }
  function setKpi(i: number, v: string) {
    setS((p) => ({ ...p, kpis: (p.kpis || []).map((k, j) => (j === i ? v : k)) }));
  }
  function addKpi() {
    setS((p) => ({ ...p, kpis: [...(p.kpis || []), ""] }));
  }

  return (
    <div className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-ink/40 p-4 py-10">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-ink">{initial.slug.startsWith("new-") ? "New SOP" : "Edit SOP"}</h3>
          <button onClick={onCancel} className="text-sm text-ink/60 hover:text-ink">
            Close
          </button>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Title">
            <input value={s.title} onChange={(e) => set("title", e.target.value)} className={inp} />
          </Field>
          <Field label="Category">
            <select value={s.category} onChange={(e) => set("category", e.target.value)} className={inp}>
              <option value="">— select —</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Owner">
            <input value={s.owner} onChange={(e) => set("owner", e.target.value)} className={inp} />
          </Field>
          <Field label="Cadence">
            <input value={s.cadence} onChange={(e) => set("cadence", e.target.value)} className={inp} />
          </Field>
        </div>

        <Field label="Summary">
          <textarea value={s.summary} onChange={(e) => set("summary", e.target.value)} rows={2} className={inp} />
        </Field>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-semibold text-ink">Steps</span>
            <button onClick={addStep} className="text-xs font-medium text-ink/70 hover:text-ink">
              + Add step
            </button>
          </div>
          {s.steps.map((st, i) => (
            <div key={i} className="mb-2 grid grid-cols-[1fr_2fr] gap-2">
              <input
                value={st.title}
                onChange={(e) => setStep(i, "title", e.target.value)}
                placeholder={`Step ${i + 1} title`}
                className={inp}
              />
              <input
                value={st.detail}
                onChange={(e) => setStep(i, "detail", e.target.value)}
                placeholder="detail"
                className={inp}
              />
            </div>
          ))}
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-semibold text-ink">Success metrics</span>
            <button onClick={addKpi} className="text-xs font-medium text-ink/70 hover:text-ink">
              + Add metric
            </button>
          </div>
          {(s.kpis || []).map((k, i) => (
            <input key={i} value={k} onChange={(e) => setKpi(i, e.target.value)} placeholder="metric" className={`${inp} mb-2`} />
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onCancel} className="rounded-lg px-4 py-2 text-sm text-ink/70 hover:bg-mist">
            Cancel
          </button>
          <button onClick={() => onSave(s)} className="rounded-lg bg-ink px-5 py-2 text-sm font-semibold text-white hover:bg-ink/90">
            Save SOP
          </button>
        </div>
      </div>
    </div>
  );
}

const inp =
  "w-full rounded-lg border border-stone/40 bg-white px-3 py-2 text-sm outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/40";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-ink/70">{label}</span>
      {children}
    </label>
  );
}

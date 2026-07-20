"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories, sops } from "@/lib/sops";

export default function Sidebar() {
  const pathname = usePathname();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return null;
    return sops.filter(
      (s) =>
        s.title.toLowerCase().includes(term) ||
        s.summary.toLowerCase().includes(term) ||
        s.category.toLowerCase().includes(term)
    );
  }, [q]);

  return (
    <>
      {/* mobile top bar */}
      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden fixed top-4 right-4 z-30 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white shadow-soft"
      >
        {open ? "Close" : "Menu"}
      </button>

      <aside
        className={`${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 fixed lg:static z-20 h-full w-72 shrink-0 border-r border-stone/30 bg-paper transition-transform duration-200`}
      >
        <div className="flex h-full flex-col">
          <div className="px-6 py-6">
            <Link href="/" className="block">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-stone">
                ANSY
              </div>
              <div className="mt-1 text-lg font-extrabold tracking-tight text-ink">
                Operations Wiki
              </div>
              <div className="mt-1 text-xs text-stone">Standard Operating Procedures</div>
            </Link>
          </div>

          <div className="px-4 pb-2">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search SOPs…"
              className="w-full rounded-lg border border-stone/40 bg-white px-3 py-2 text-sm outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/40"
            />
          </div>

          <nav className="flex-1 overflow-y-auto px-3 pb-8">
            {filtered ? (
              <div className="px-3 py-2">
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone">
                  Results ({filtered.length})
                </div>
                {filtered.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/sop/${s.slug}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-ink/80 hover:bg-sage/30"
                  >
                    {s.title}
                  </Link>
                ))}
                {filtered.length === 0 && (
                  <div className="px-3 py-2 text-sm text-stone">No matches.</div>
                )}
              </div>
            ) : (
              categories.map((c) => (
                <div key={c.slug} className="mb-4">
                  <div className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-stone">
                    {c.title}
                  </div>
                  {sops
                    .filter((s) => s.category === c.slug)
                    .map((s) => {
                      const active = pathname === `/sop/${s.slug}`;
                      return (
                        <Link
                          key={s.slug}
                          href={`/sop/${s.slug}`}
                          onClick={() => setOpen(false)}
                          className={`block rounded-lg px-3 py-2 text-sm transition ${
                            active
                              ? "bg-ink font-semibold text-white"
                              : "text-ink/75 hover:bg-sage/30"
                          }`}
                        >
                          {s.title}
                        </Link>
                      );
                    })}
                </div>
              ))
            )}
          </nav>

          <div className="border-t border-stone/30 px-6 py-4">
            <Link
              href="/edit"
              className="text-xs font-medium text-stone transition hover:text-ink"
            >
              ⚙ Edit SOPs
            </Link>
            <div className="mt-1 text-xs text-stone">
              v1.0 · Internal · Last reviewed weekly
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

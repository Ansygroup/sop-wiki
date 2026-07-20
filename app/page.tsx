import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import { categories, sops, sopsByCategory } from "@/lib/sops";

export default function Home() {
  const grouped = sopsByCategory();
  const total = sops.length;

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 bg-grid">
        <div className="mx-auto max-w-5xl px-6 py-14 lg:px-12">
          <header className="mb-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-sage/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink/70">
              <span className="h-1.5 w-1.5 rounded-full bg-ink" />
              {total} live SOPs
            </div>
            <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-tight text-ink lg:text-5xl">
              How ANSY delivers, in one place.
            </h1>
            <p className="mt-4 max-w-xl text-base text-ink/70">
              The single source of truth for our operations. Every procedure is
              scoped, owned, and repeatable — so client work stays predictable
              as we grow.
            </p>
          </header>

          {categories.map((c) => (
            <section key={c.slug} className="mb-12">
              <div className="mb-4 flex items-baseline justify-between border-b border-stone/30 pb-2">
                <h2 className="text-xl font-bold tracking-tight text-ink">
                  {c.title}
                </h2>
                <span className="text-xs text-stone">{grouped[c.slug].length} procedures</span>
              </div>
              <p className="mb-5 max-w-2xl text-sm text-ink/60">{c.blurb}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {grouped[c.slug].map((s) => (
                  <Link
                    key={s.slug}
                    href={`/sop/${s.slug}`}
                    className="group rounded-2xl border border-stone/25 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-sage"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-ink group-hover:text-ink">
                        {s.title}
                      </h3>
                      <span className="text-stone transition group-hover:translate-x-0.5">
                        →
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-3 text-sm text-ink/60">
                      {s.summary}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-xs text-stone">
                      <span className="rounded-full bg-mist px-2 py-0.5 font-medium text-ink/70">
                        {s.owner}
                      </span>
                      <span>·</span>
                      <span>{s.cadence}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}

          <footer className="mt-16 border-t border-stone/30 pt-6 text-xs text-stone">
            ANSY Operations Wiki · Internal use only · Built to keep delivery
            boring, predictable, and excellent.
          </footer>
        </div>
      </main>
    </div>
  );
}

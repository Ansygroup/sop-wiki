import Link from "next/link";
import { notFound } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { getCategory, getSop, sops } from "@/lib/sops";

export function generateStaticParams() {
  return sops.map((s) => ({ slug: s.slug }));
}

export default function SopPage({ params }: { params: { slug: string } }) {
  const sop = getSop(params.slug);
  if (!sop) notFound();
  const category = getCategory(sop.category);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 bg-grid">
        <div className="mx-auto max-w-3xl px-6 py-12 lg:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-stone transition hover:text-ink"
          >
            ← All SOPs
          </Link>

          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-sage/50 px-2.5 py-1 font-semibold text-ink/80">
                {category?.title}
              </span>
              <span className="rounded-full bg-mist px-2.5 py-1 font-medium text-ink/70">
                Owner: {sop.owner}
              </span>
              <span className="rounded-full bg-mist px-2.5 py-1 font-medium text-ink/70">
                {sop.cadence}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink lg:text-4xl">
              {sop.title}
            </h1>
            <p className="mt-3 text-lg text-ink/70">{sop.summary}</p>
          </div>

          <ol className="mt-10 space-y-4">
            {sop.steps.map((step, i) => (
              <li
                key={i}
                className="flex gap-4 rounded-2xl border border-stone/25 bg-white p-5 shadow-soft"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/70">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {sop.kpis && (
            <div className="mt-10 rounded-2xl bg-ink p-6 text-white">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
                Success Metrics
              </div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {sop.kpis.map((k, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <span className="text-sage">✓</span>
                    {k}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 border-t border-stone/30 pt-6 text-xs text-stone">
            This procedure is reviewed weekly. Propose edits in the #ops channel.
          </div>
        </div>
      </main>
    </div>
  );
}

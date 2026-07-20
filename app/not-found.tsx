import Link from "next/link";
import Sidebar from "@/components/Sidebar";

export default function NotFound() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 bg-grid">
        <div className="mx-auto max-w-2xl px-6 py-24 text-center">
          <div className="text-6xl font-extrabold tracking-tight text-ink">404</div>
          <p className="mt-3 text-ink/60">That SOP doesn't exist (yet).</p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/90"
          >
            Back to the wiki
          </Link>
        </div>
      </main>
    </div>
  );
}

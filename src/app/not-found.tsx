import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grain relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-pitch px-6 text-center">
      {/* glow backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 35%, rgba(247,209,2,0.18), transparent 70%)",
        }}
      />

      <p className="relative font-mono text-xs uppercase tracking-[0.4em] text-csk/80">
        Run Out
      </p>

      <h1 className="relative mt-4 font-display text-[22vw] leading-none text-csk drop-shadow-[0_0_40px_rgba(247,209,2,0.35)] sm:text-[180px]">
        404
      </h1>

      <p className="relative mt-2 max-w-md text-balance text-lg text-white/70">
        This delivery sailed over the Chepauk stands. The page you&apos;re
        looking for isn&apos;t in the squad.
      </p>

      <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-csk px-7 py-3 text-sm font-semibold uppercase tracking-wider text-pitch transition-transform hover:scale-105"
        >
          Back to the Den
        </Link>
        <Link
          href="/legacy/"
          className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-white/80 transition-colors hover:border-csk hover:text-csk"
        >
          The Legacy
        </Link>
      </div>
    </main>
  );
}

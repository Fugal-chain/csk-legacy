import Link from "next/link";

const SITEMAP = [
  { href: "/legacy", label: "The Legacy" },
  { href: "/seasons", label: "Seasons" },
  { href: "/matches", label: "Great Matches" },
  { href: "/rivalries", label: "Rivalries" },
  { href: "/legends", label: "The Lions" },
  { href: "/trophies", label: "Trophy Room" },
  { href: "/fans", label: "Yellow Army" },
  { href: "/roar-2026", label: "Roar 2026" },
];

export default function Footer() {
  return (
    <footer className="border-t border-csk-yellow/15 bg-void px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-display text-5xl uppercase leading-none tracking-tightest text-csk-yellow sm:text-6xl">
              CSK
            </p>
            <p className="mt-3 max-w-xs font-mono text-[11px] leading-relaxed text-bone/40">
              A fan-built tribute to the legacy of the Chennai Super Kings. Not an
              official CSK property.
            </p>
          </div>

          {/* Sitemap */}
          <nav aria-label="Site" className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-4">
            {SITEMAP.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="font-mono text-[11px] uppercase tracking-[0.15em] text-bone/55 transition-colors hover:text-csk-yellow"
              >
                {s.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-bone/45">
            <span>M. A. Chidambaram Stadium · Chepauk</span>
            <span>Est. 24 January 2008 · Chennai</span>
            <span>
              Data: Wikipedia · ESPNcricinfo —{" "}
              <span className="text-csk-yellow/70">verified Dec 2025</span>
            </span>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-bone/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/30">
            © {new Date().getFullYear()} · Made by the Yellow Army, for the Yellow Army
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-csk-yellow/60">
            Whistle Podu 🦁
          </p>
        </div>
      </div>
    </footer>
  );
}

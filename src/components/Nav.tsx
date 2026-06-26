"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/legacy", label: "The Legacy" },
  { href: "/seasons", label: "Seasons" },
  { href: "/matches", label: "Great Matches" },
  { href: "/rivalries", label: "Rivalries" },
  { href: "/legends", label: "The Lions" },
  { href: "/trophies", label: "Trophy Room" },
  { href: "/fans", label: "Yellow Army" },
  { href: "/roar-2026", label: "Roar 2026" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-[70] transition-colors duration-500 ${
        solid || open
          ? "bg-void/90 backdrop-blur-md border-b border-csk-yellow/15"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="CSK — home">
          <span className="font-display text-2xl leading-none tracking-tightest text-csk-yellow">
            CSK
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-bone/50 sm:block">
            Est. 2008
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-5 lg:flex">
          {LINKS.map((l) => {
            const activeLink = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`font-mono text-[11px] uppercase tracking-[0.18em] transition-colors hover:text-csk-yellow ${
                    activeLink ? "text-csk-yellow" : "text-bone/70"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.25em] text-csk-yellow/80 sm:block">
            5× Champions
          </span>
          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-bone/20 text-bone lg:hidden"
          >
            <span className="font-mono text-sm">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden px-5 pb-4 lg:hidden"
          >
            {LINKS.map((l) => (
              <li key={l.href} className="border-b border-bone/10">
                <Link
                  href={l.href}
                  className={`block py-3 font-mono text-xs uppercase tracking-[0.2em] ${
                    pathname === l.href ? "text-csk-yellow" : "text-bone/75"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

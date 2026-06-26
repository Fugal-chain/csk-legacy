"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ERAS } from "@/data/csk";
import { WHY_BEST } from "@/data/extra";

export default function LegacyTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <>
      {/* ── Scroll-filled era spine ── */}
      <section className="relative bg-void px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-csk-yellow">
            2008 → 2026 · The Evolution
          </p>
          <h2 className="mb-16 font-display text-5xl uppercase leading-[0.9] tracking-tightest text-bone sm:text-7xl">
            Four eras,<br />
            <span className="text-csk-yellow">one unbroken roar</span>
          </h2>

          <div ref={ref} className="relative pl-10 sm:pl-16">
            {/* Track */}
            <div className="absolute left-3 top-0 h-full w-px bg-bone/15 sm:left-5" />
            {/* Fill */}
            <motion.div
              style={{ height: fill }}
              className="absolute left-3 top-0 w-px bg-csk-yellow sm:left-5"
            />

            {ERAS.map((e, i) => (
              <motion.div
                key={e.years}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative mb-16 last:mb-0"
              >
                <span className="absolute -left-[34px] top-1.5 h-3 w-3 rounded-full bg-csk-yellow ring-4 ring-void sm:-left-[50px]" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-csk-yellow">
                  {e.years}
                </span>
                <h3 className="mt-2 font-display text-3xl uppercase leading-none tracking-tightest text-bone sm:text-4xl">
                  {e.title}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-bone/70">
                  {e.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why the best ── */}
      <section className="relative overflow-hidden bg-ink px-5 py-24 sm:px-8 sm:py-32">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-csk-yellow/40 to-transparent"
        />
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-csk-yellow">
            The Case
          </p>
          <h2 className="mb-14 font-display text-5xl uppercase leading-[0.9] tracking-tightest text-bone sm:text-7xl">
            Why they are<br />
            <span className="text-csk-yellow">the best</span>
          </h2>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-bone/10 bg-bone/10 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_BEST.map((w, i) => (
              <motion.div
                key={w.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 5) * 0.06 }}
                className="bg-void p-7"
              >
                <span className="font-mono text-xs text-csk-yellow">{w.n}</span>
                <h3 className="mt-6 font-display text-xl uppercase leading-none tracking-tightest text-bone">
                  {w.head}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone/60">{w.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

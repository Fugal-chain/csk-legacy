"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { HEADLINE_STATS } from "@/data/csk";

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="legacy" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="mb-14 max-w-2xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-csk-yellow">
          The Ledger
        </p>
        <h2 className="font-display text-5xl uppercase leading-[0.9] tracking-tightest text-bone sm:text-7xl">
          Numbers that<br />
          <span className="text-csk-yellow">refuse to fade</span>
        </h2>
      </div>

      <div ref={ref} className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-csk-yellow/15 lg:grid-cols-4">
        {HEADLINE_STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative bg-ink p-7 transition-colors hover:bg-[#16150f] sm:p-9"
          >
            <span className="block font-display text-6xl leading-none text-csk-yellow transition-transform duration-500 group-hover:-translate-y-1 sm:text-8xl">
              {s.value}
            </span>
            <span className="mt-4 block font-sans text-sm font-semibold uppercase tracking-wide text-bone">
              {s.label}
            </span>
            <span className="mt-1 block font-mono text-[11px] leading-relaxed text-bone/45">
              {s.foot}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

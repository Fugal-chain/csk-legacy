"use client";

import { motion } from "framer-motion";
import { GREAT_MATCHES } from "@/data/extra";

export default function GreatMatches() {
  return (
    <section className="relative bg-void px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl space-y-6">
        {GREAT_MATCHES.map((m, i) => (
          <motion.article
            key={m.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="group relative grid grid-cols-1 gap-6 overflow-hidden rounded-3xl border border-bone/12 bg-ink p-7 transition-colors hover:border-csk-yellow/40 sm:p-10 lg:grid-cols-[160px_1fr]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -right-4 -top-8 select-none font-display text-[10rem] leading-none text-csk-yellow/[0.05] transition-all duration-500 group-hover:text-csk-yellow/15"
            >
              {m.year}
            </span>

            <div className="relative z-10">
              <span className="font-display text-6xl leading-none tracking-tightest text-csk-yellow sm:text-7xl">
                {m.year}
              </span>
            </div>

            <div className="relative z-10">
              <span className="inline-block rounded-full bg-csk-yellow/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-csk-yellow">
                {m.hero}
              </span>
              <h3 className="mt-4 font-display text-3xl uppercase leading-none tracking-tightest text-bone sm:text-4xl">
                {m.title}
              </h3>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wide text-bone/50">
                {m.result}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-bone/75">
                {m.story}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

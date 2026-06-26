"use client";

import { motion } from "framer-motion";
import { RIVALRIES, type Rivalry } from "@/data/extra";

const accent: Record<Rivalry["accent"], { text: string; bar: string; glow: string }> = {
  yellow: { text: "text-csk-yellow", bar: "bg-csk-yellow", glow: "rgba(249,205,5,0.18)" },
  blue: { text: "text-[#5a93d6]", bar: "bg-lion-blue", glow: "rgba(0,59,122,0.4)" },
  clay: { text: "text-clay", bar: "bg-clay", glow: "rgba(200,69,30,0.25)" },
};

export default function Rivalries() {
  return (
    <section className="relative bg-void px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
        {RIVALRIES.map((r, i) => {
          const a = accent[r.accent];
          return (
            <motion.article
              key={r.opp}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-bone/12 bg-ink p-8"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `radial-gradient(120% 80% at 50% 0%, ${a.glow}, transparent 60%)` }}
              />
              <div className="relative z-10 flex items-baseline gap-3">
                <span className="font-display text-3xl uppercase leading-none tracking-tightest text-csk-yellow">
                  CSK
                </span>
                <span className="font-mono text-xs text-bone/40">vs</span>
                <span className={`font-display text-3xl uppercase leading-none tracking-tightest ${a.text}`}>
                  {r.short}
                </span>
              </div>

              <p className="relative z-10 mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/45">
                {r.tagline}
              </p>
              <h3 className="relative z-10 mt-1 font-display text-2xl uppercase leading-none tracking-tightest text-bone">
                {r.opp}
              </h3>
              <p className="relative z-10 mt-4 flex-1 text-sm leading-relaxed text-bone/70">
                {r.body}
              </p>

              <div className="relative z-10 mt-6 flex items-center justify-between border-t border-bone/10 pt-4">
                <span className={`font-display text-xl uppercase tracking-tightest ${a.text}`}>
                  {r.stat}
                </span>
                <span className={`h-1 w-12 rounded-full ${a.bar}`} />
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

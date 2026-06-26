"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SEASONS, type Season } from "@/data/extra";

const tagStyle: Record<Season["tag"], { dot: string; chip: string; label: string }> = {
  champions: { dot: "bg-csk-yellow", chip: "bg-csk-yellow text-void", label: "Champions" },
  runner: { dot: "bg-bone/70", chip: "bg-bone/15 text-bone", label: "Runners-up" },
  playoff: { dot: "bg-lion-blue", chip: "bg-lion-blue/30 text-[#9cc3f0]", label: "Playoffs" },
  league: { dot: "bg-clay", chip: "bg-clay/20 text-clay", label: "League stage" },
  banned: { dot: "bg-bone/25", chip: "bg-bone/10 text-bone/50", label: "Suspended" },
};

export default function SeasonsGrid() {
  const [open, setOpen] = useState<string | null>("2023");
  const titles = SEASONS.filter((s) => s.tag === "champions").length;

  return (
    <section className="relative bg-void px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-5xl">
        {/* Legend */}
        <div className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          {Object.values(tagStyle).map((t) => (
            <span key={t.label} className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wide text-bone/55">
              <span className={`h-2.5 w-2.5 rounded-full ${t.dot}`} />
              {t.label}
            </span>
          ))}
          <span className="ml-auto font-mono text-xs uppercase tracking-[0.2em] text-csk-yellow">
            {titles} titles · 18 seasons
          </span>
        </div>

        <div className="divide-y divide-bone/10 border-y border-bone/10">
          {SEASONS.map((s, i) => {
            const isOpen = open === s.year;
            const t = tagStyle[s.tag];
            return (
              <motion.div
                key={s.year}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.03, 0.3) }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : s.year)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center gap-4 py-5 text-left"
                >
                  <span className={`h-3 w-3 shrink-0 rounded-full ${t.dot}`} />
                  <span className="w-20 shrink-0 font-display text-3xl leading-none tracking-tightest text-bone sm:text-4xl">
                    {s.year}
                  </span>
                  <span
                    className={`hidden shrink-0 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] sm:inline-block ${t.chip}`}
                  >
                    {s.finish}
                  </span>
                  <span className="flex-1 truncate font-mono text-xs uppercase tracking-wide text-bone/45 group-hover:text-bone/70">
                    {s.captain}
                  </span>
                  <span className={`font-mono text-bone/40 transition-transform ${isOpen ? "rotate-90 text-csk-yellow" : ""}`}>
                    →
                  </span>
                </button>

                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pl-11 pr-4 sm:pl-24">
                    <p className="max-w-2xl text-base leading-relaxed text-bone/75">{s.story}</p>
                    {(s.topRun || s.topWkt) && (
                      <div className="mt-4 flex flex-wrap gap-6">
                        {s.topRun && (
                          <span className="font-mono text-[11px] uppercase tracking-wide text-bone/50">
                            Top bat · <span className="text-csk-yellow">{s.topRun}</span>
                          </span>
                        )}
                        {s.topWkt && (
                          <span className="font-mono text-[11px] uppercase tracking-wide text-bone/50">
                            Top bowl · <span className="text-csk-yellow">{s.topWkt}</span>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

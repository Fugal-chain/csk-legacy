"use client";

import { motion } from "framer-motion";
import { TITLES } from "@/data/csk";

export default function Trophies() {
  return (
    <section id="trophies" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      {/* Ambient stripe */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-csk-yellow/40 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-csk-yellow">
              The Trophy Room
            </p>
            <h2 className="font-display text-5xl uppercase leading-[0.9] tracking-tightest text-bone sm:text-7xl">
              Seven nights of<br />
              <span className="text-csk-yellow">silverware</span>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-xs leading-relaxed text-bone/45">
            5 IPL titles · 2 Champions League T20 crowns. Hover a card to relive
            the night.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TITLES.map((t, i) => (
            <motion.article
              key={`${t.year}-${t.comp}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-csk-yellow/15 bg-void p-7 transition-colors hover:border-csk-yellow/50"
            >
              <div
                aria-hidden
                className="absolute -right-6 -top-8 font-display text-[7rem] leading-none text-csk-yellow/[0.07] transition-all duration-500 group-hover:text-csk-yellow/20"
              >
                {t.year}
              </div>
              <span
                className={`inline-block rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.15em] ${
                  t.comp === "IPL"
                    ? "bg-csk-yellow text-void"
                    : "bg-lion-blue text-bone"
                }`}
              >
                {t.comp} · {t.year}
              </span>
              <h3 className="relative mt-8 font-display text-2xl uppercase leading-none tracking-tightest text-bone">
                Beat {t.beat}
              </h3>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wide text-bone/45">
                {t.venue}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-bone/70">{t.note}</p>
            </motion.article>
          ))}

          {/* The empty plinth — a quiet, true note about the chase */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center rounded-2xl border border-dashed border-bone/15 p-7"
          >
            <span className="font-display text-2xl uppercase tracking-tightest text-bone/40">
              The sixth
            </span>
            <p className="mt-2 text-sm leading-relaxed text-bone/40">
              Still being chased. The whistle hasn&apos;t stopped.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

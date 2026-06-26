"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FAN_FACTS, FAN_MOMENTS } from "@/data/extra";
import { MEMORIES } from "@/data/csk";

export default function FanCulture() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <>
      {/* ── Fan-craze facts ── */}
      <section className="relative bg-void px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-2xl border border-bone/10 bg-bone/10 sm:grid-cols-2 lg:grid-cols-4">
          {FAN_FACTS.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.07 }}
              className="bg-void p-8"
            >
              <p className="font-display text-3xl uppercase leading-none tracking-tightest text-csk-yellow sm:text-4xl">
                {f.value}
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/80">
                {f.label}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-bone/45">{f.foot}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Memory wall (parallax) ── */}
      <section ref={ref} className="relative overflow-hidden bg-ink py-16">
        <motion.div style={{ x: drift }} aria-hidden className="flex gap-4 px-4 opacity-30">
          {[...MEMORIES, ...MEMORIES].map((m, i) => (
            <div key={i} className="relative h-48 w-72 shrink-0 overflow-hidden rounded-xl grayscale sm:h-60 sm:w-96">
              <Image src={m.src} alt="" fill sizes="384px" className="object-cover" />
            </div>
          ))}
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-transparent to-ink" />
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center">
          <p className="font-display text-5xl uppercase tracking-tightest text-csk-yellow sm:text-7xl">
            Whistle Podu
          </p>
        </div>
      </section>

      {/* ── Fan moments ── */}
      <section className="relative bg-void px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-14 font-display text-5xl uppercase leading-[0.9] tracking-tightest text-bone sm:text-7xl">
            The loudest<br />
            <span className="text-csk-yellow">yellow on earth</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {FAN_MOMENTS.map((f, i) => (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: (i % 2) * 0.08 }}
                className="rounded-2xl border border-bone/12 bg-ink p-8 transition-colors hover:border-csk-yellow/40"
              >
                <h3 className="font-display text-2xl uppercase leading-none tracking-tightest text-csk-yellow">
                  {f.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-bone/70">{f.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

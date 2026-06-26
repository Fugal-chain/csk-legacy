"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ROAR_2026 } from "@/data/extra";

// Countdown to a symbolic 2026 IPL season opener (late March).
const TARGET = new Date("2026-03-21T00:00:00").getTime();

function useCountdown() {
  const [t, setT] = useState<{ d: number; h: number; m: number; s: number } | null>(null);
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, TARGET - Date.now());
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export default function Roar2026() {
  const ref = useRef<HTMLDivElement>(null);
  const cd = useCountdown();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.7, 0.3]);

  const units = cd
    ? [
        { v: cd.d, l: "Days" },
        { v: cd.h, l: "Hrs" },
        { v: cd.m, l: "Min" },
        { v: cd.s, l: "Sec" },
      ]
    : [];

  return (
    <section ref={ref} className="relative overflow-hidden bg-void px-5 py-24 sm:px-8 sm:py-32">
      <motion.div
        aria-hidden
        style={{ opacity: glow }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[90vmax] w-[90vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(249,205,5,0.16)_0%,_transparent_60%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Countdown */}
        <p className="mb-3 text-center font-mono text-xs uppercase tracking-[0.35em] text-csk-yellow">
          {ROAR_2026.countdownLabel}
        </p>
        <div className="mb-16 flex items-end justify-center gap-4 sm:gap-8">
          {units.map((u) => (
            <div key={u.l} className="text-center">
              <span className="block font-display text-6xl leading-none tracking-tightest text-bone sm:text-8xl">
                {String(u.v).padStart(2, "0")}
              </span>
              <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.3em] text-bone/45">
                {u.l}
              </span>
            </div>
          ))}
        </div>

        <p className="mx-auto max-w-2xl text-balance text-center text-base leading-relaxed text-bone/70 sm:text-lg">
          {ROAR_2026.lede}
        </p>

        {/* Pillars */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROAR_2026.pillars.map((p, i) => (
            <motion.div
              key={p.k}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.08 }}
              className="rounded-2xl border border-csk-yellow/20 bg-ink p-7 transition-colors hover:border-csk-yellow/55"
            >
              <h3 className="font-display text-xl uppercase leading-none tracking-tightest text-csk-yellow">
                {p.k}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/65">{p.v}</p>
            </motion.div>
          ))}
        </div>

        {/* The sixth star line */}
        <div className="mt-20 text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            {[1, 2, 3, 4, 5].map((s) => (
              <span key={s} className="text-2xl text-csk-yellow sm:text-3xl">★</span>
            ))}
            <motion.span
              initial={{ opacity: 0.2, scale: 0.8 }}
              whileInView={{ opacity: [0.2, 1, 0.4], scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-2xl text-bone/30 sm:text-3xl"
            >
              ☆
            </motion.span>
          </div>
          <p className="font-display text-5xl uppercase leading-[0.85] tracking-tightest text-bone sm:text-7xl">
            Five and counting.<br />
            <span className="text-csk-yellow">The sixth is coming.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

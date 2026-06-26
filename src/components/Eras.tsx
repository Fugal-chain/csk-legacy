"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ERAS } from "@/data/csk";

export default function Eras() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const line = useTransform(scrollYProgress, [0.1, 0.85], ["0%", "100%"]);

  return (
    <section className="relative mx-auto max-w-5xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="mb-16">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-csk-yellow">
          1 8   Y E A R S
        </p>
        <h2 className="font-display text-5xl uppercase leading-[0.9] tracking-tightest text-bone sm:text-7xl">
          A Timeline of Roars
        </h2>
      </div>

      <div ref={ref} className="relative pl-8 sm:pl-12">
        {/* Spine */}
        <div className="absolute left-2 top-0 h-full w-px bg-csk-yellow/15 sm:left-3">
          <motion.div style={{ height: line }} className="w-full bg-csk-yellow" />
        </div>

        <div className="space-y-16">
          {ERAS.map((era, i) => (
            <motion.div
              key={era.years}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <span className="absolute -left-[1.85rem] top-2 h-3 w-3 rounded-full bg-csk-yellow ring-4 ring-void sm:-left-[2.35rem]" />
              <span className="font-mono text-sm tracking-[0.2em] text-csk-yellow">
                {era.years}
              </span>
              <h3 className="mt-2 font-display text-3xl uppercase leading-none tracking-tightest text-bone sm:text-4xl">
                {era.title}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-bone/65">
                {era.body}
              </p>
              <span
                aria-hidden
                className="pointer-events-none absolute -top-6 right-0 font-display text-7xl text-bone/[0.04] sm:text-9xl"
              >
                0{i + 1}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

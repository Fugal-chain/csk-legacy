"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const WORD = "Whistle Podu".toUpperCase();

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax depth layers
  const yBack = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const yFront = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex h-[100svh] min-h-[640px] items-center justify-center overflow-hidden"
    >
      {/* Layer 1 — radial glow, the floodlights of Chepauk */}
      <motion.div
        style={{ y: yBack, scale }}
        className="absolute inset-0 -z-10"
        aria-hidden
      >
        <div className="absolute left-1/2 top-1/2 h-[120vmax] w-[120vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(249,205,5,0.18)_0%,_rgba(249,205,5,0.04)_35%,_transparent_60%)]" />
      </motion.div>

      {/* Layer 2 — colossal hollow numeral 7, Dhoni's mark, scrubbing in the background */}
      <motion.span
        style={{ y: yBack }}
        aria-hidden
        className="pointer-events-none absolute -z-10 select-none font-display text-[58vw] leading-none text-csk-yellow/[0.06] sm:text-[44vw]"
      >
        07
      </motion.span>

      {/* Foreground content */}
      <motion.div
        style={{ y: yFront, opacity: fade }}
        className="relative z-10 mx-auto max-w-5xl px-5 text-center"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.05em" }}
          animate={{ opacity: 1, letterSpacing: "0.4em" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6 font-mono text-[11px] uppercase text-csk-yellow sm:text-xs"
        >
          Chennai Super Kings · Since 2008
        </motion.p>

        <h1 className="font-display uppercase leading-[0.82] tracking-tightest">
          <Line text="ROAR" delay={0.35} />
          <Line text="OF THE" delay={0.5} muted />
          <Line text="LION" delay={0.65} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="mx-auto mt-8 max-w-xl text-balance text-base leading-relaxed text-bone/75 sm:text-lg"
        >
          Five titles. Ten finals. The loudest yellow on earth. This is the legacy
          of the Yellow Army — and the men who built Fortress Chepauk.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          <a
            href="#trophies"
            className="group rounded-full bg-csk-yellow px-7 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em] text-void transition-transform hover:scale-[1.03]"
          >
            Enter the Trophy Room
          </a>
          <a
            href="#lions"
            className="font-mono text-xs uppercase tracking-[0.15em] text-bone/70 underline-offset-8 hover:text-csk-yellow hover:underline"
          >
            Meet the Lions
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-bone/40"
      >
        ↓ scroll
      </motion.div>
    </section>
  );
}

function Line({ text, delay, muted }: { text: string; delay: number; muted?: boolean }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: "110%", rotate: 4 }}
        animate={{ y: "0%", rotate: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-block text-[18vw] sm:text-[14vw] lg:text-[11rem] ${
          muted ? "stencil" : "text-bone"
        }`}
      >
        {text}
      </motion.span>
    </span>
  );
}

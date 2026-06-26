"use client";

import { motion } from "framer-motion";

// Reusable cinematic page header for the interior legacy pages.
export default function PageHero({
  kicker,
  title,
  lede,
  numeral,
}: {
  kicker: string;
  title: React.ReactNode;
  lede?: string;
  numeral?: string;
}) {
  return (
    <header className="relative flex min-h-[60svh] items-end overflow-hidden bg-void px-5 pb-14 pt-36 sm:px-8 sm:pb-20 sm:pt-44">
      {/* Floodlight glow */}
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-[80vmax] w-[80vmax] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(circle,_rgba(249,205,5,0.14)_0%,_transparent_60%)]"
      />
      {numeral && (
        <span
          aria-hidden
          className="pointer-events-none absolute -right-6 bottom-0 select-none font-display text-[34vw] leading-[0.7] text-csk-yellow/[0.06] sm:text-[24vw]"
        >
          {numeral}
        </span>
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-5 font-mono text-xs uppercase tracking-[0.35em] text-csk-yellow"
        >
          {kicker}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-6xl uppercase leading-[0.82] tracking-tightest text-bone sm:text-8xl"
        >
          {title}
        </motion.h1>
        {lede && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-7 max-w-2xl text-balance text-base leading-relaxed text-bone/70 sm:text-lg"
          >
            {lede}
          </motion.p>
        )}
      </div>
    </header>
  );
}

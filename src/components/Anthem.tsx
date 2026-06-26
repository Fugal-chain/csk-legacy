"use client";

import { motion } from "framer-motion";

export default function Anthem() {
  return (
    <section
      id="anthem"
      className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-csk-yellow py-28"
    >
      {/* Concentric whistle rings */}
      <div aria-hidden className="absolute inset-0 flex items-center justify-center">
        {[1, 2, 3, 4].map((r) => (
          <motion.span
            key={r}
            initial={{ scale: 0.4, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 0.5 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: r * 0.15, ease: "easeOut" }}
            className="absolute rounded-full border border-void/20"
            style={{ width: `${r * 22}vmin`, height: `${r * 22}vmin` }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.35em] text-void/70">
          The Anthem · 2018
        </p>
        <h2 className="font-display text-6xl uppercase leading-[0.85] tracking-tightest text-void sm:text-8xl lg:text-9xl">
          Whistle<br />Podu!
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-balance text-base leading-relaxed text-void/75 sm:text-lg">
          Blow the whistle. It is the sound of 33 million across the Yellow Army,
          the roar that turns Chepauk into a fortress and a home ground into the
          Lions&apos; den. One team. One colour. One unbroken note.
        </p>

        <motion.div
          whileHover={{ scale: 1.04 }}
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-void px-7 py-3"
        >
          <span className="h-2 w-2 animate-flicker rounded-full bg-csk-yellow" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-csk-yellow">
            Anbuden · Yellove · Forever
          </span>
        </motion.div>
      </div>
    </section>
  );
}

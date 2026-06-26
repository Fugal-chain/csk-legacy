"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MEMORIES } from "@/data/csk";

export default function TrophyGallery() {
  return (
    <section className="relative bg-void px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-csk-yellow">
          Memories Wall
        </p>
        <h2 className="mb-12 font-display text-5xl uppercase leading-[0.9] tracking-tightest text-bone sm:text-6xl">
          The nights<br />
          <span className="text-csk-yellow">in yellow</span>
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3">
          {MEMORIES.map((m, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl border border-bone/12 ${
                i % 5 === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
            >
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={m.src}
                  alt={m.caption}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/85 via-transparent to-transparent" />
              </div>
              <figcaption className="absolute bottom-0 left-0 p-5">
                <span className="font-display text-xl uppercase leading-none tracking-tightest text-bone">
                  {m.caption}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

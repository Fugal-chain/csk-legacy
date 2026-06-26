"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const CARDS = [
  { href: "/legacy", n: "01", title: "The Legacy", body: "2008 → 2026. How a last-ball heartbreak became a five-title dynasty.", accent: "yellow" },
  { href: "/seasons", n: "02", title: "Every Season", body: "Year by year — every final, every crown, every comeback.", accent: "blue" },
  { href: "/matches", n: "03", title: "Greatest Matches", body: "Watson's bloodied 117. Jadeja's last-ball four. The nights that defined CSK.", accent: "clay" },
  { href: "/rivalries", n: "04", title: "Rivalries", body: "MI, RCB, KKR — the head-to-heads that light up Chepauk.", accent: "yellow" },
  { href: "/legends", n: "05", title: "The Lions", body: "Dhoni, Raina, Jadeja, Faf, Bravo, Watson — tap to zoom into the legend.", accent: "blue" },
  { href: "/trophies", n: "06", title: "Trophy Room", body: "Seven nights of silverware — 5 IPL, 2 Champions League T20.", accent: "clay" },
  { href: "/fans", n: "07", title: "Yellow Army", body: "Whistle Podu, Yellove, and the most loyal fanbase in the game.", accent: "yellow" },
  { href: "/roar-2026", n: "08", title: "Roar 2026", body: "The next chapter — a new guard chasing a record sixth crown.", accent: "blue" },
];

const accentText: Record<string, string> = {
  yellow: "text-csk-yellow",
  blue: "text-[#5a93d6]",
  clay: "text-clay",
};

export default function Explore() {
  return (
    <section className="relative bg-void px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-csk-yellow">
          Explore the Den
        </p>
        <h2 className="mb-14 font-display text-5xl uppercase leading-[0.9] tracking-tightest text-bone sm:text-7xl">
          The whole story,<br />
          <span className="text-csk-yellow">one roar at a time</span>
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c, i) => (
            <motion.div
              key={c.href}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={c.href}
                className="group flex h-full flex-col justify-between rounded-2xl border border-bone/12 bg-ink p-6 transition-all hover:border-csk-yellow/45 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <span className={`font-mono text-xs ${accentText[c.accent]}`}>{c.n}</span>
                  <span className="font-mono text-lg text-bone/30 transition-transform group-hover:translate-x-1 group-hover:text-csk-yellow">
                    →
                  </span>
                </div>
                <div className="mt-10">
                  <h3 className="font-display text-2xl uppercase leading-none tracking-tightest text-bone">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone/55">{c.body}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

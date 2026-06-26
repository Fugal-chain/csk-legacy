"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { PLAYERS, MEMORIES, type Player } from "@/data/csk";

const accentMap: Record<
  Player["accent"],
  { ring: string; text: string; bg: string; glow: string }
> = {
  yellow: {
    ring: "border-csk-yellow/40",
    text: "text-csk-yellow",
    bg: "bg-csk-yellow",
    glow: "rgba(249,205,5,0.45)",
  },
  blue: {
    ring: "border-lion-blue/50",
    text: "text-[#5a93d6]",
    bg: "bg-lion-blue",
    glow: "rgba(90,147,214,0.4)",
  },
  clay: {
    ring: "border-clay/50",
    text: "text-clay",
    bg: "bg-clay",
    glow: "rgba(200,69,30,0.42)",
  },
};

export default function Lions() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Player | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Horizontal scrub of the banner reel
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-80%"]);
  // Slow parallax drift of the memories backdrop
  const bgX = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  return (
    <section id="lions" ref={ref} className="relative h-[640vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-void">
        {/* ── Memories / trophy-lift photo backdrop ── */}
        <MemoryBackdrop style={{ x: bgX }} />

        {/* Section heading */}
        <div className="relative z-10 shrink-0 px-5 pt-20 sm:px-8 sm:pt-24">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-csk-yellow">
            The Lions · Highlight Banner
          </p>
          <h2 className="font-display text-5xl uppercase leading-[0.85] tracking-tightest text-bone sm:text-7xl">
            Six who became<br />
            <span className="text-csk-yellow">the legend</span>
          </h2>
          <p className="mt-3 max-w-md text-sm text-bone/55">
            Tap a legend to zoom in on the story behind the yellow.
          </p>
        </div>

        {/* Horizontal banner of cropped, background-free cutouts */}
        <div className="relative z-10 flex flex-1 items-end">
          <motion.div
            style={{ x }}
            className="flex items-end gap-2 px-5 sm:gap-6 sm:px-8"
          >
            {PLAYERS.map((p) => (
              <BannerFigure key={p.id} p={p} onOpen={() => setActive(p)} />
            ))}
            <EndPanel />
          </motion.div>
        </div>

        {/* Progress hint */}
        <div className="relative z-10 shrink-0 px-5 pb-6 sm:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone/35">
            keep scrolling — the banner runs sideways →
          </p>
        </div>
      </div>

      {/* Zoom / detail modal */}
      <AnimatePresence>
        {active && (
          <PlayerModal player={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ───────────────────────── Memories backdrop ───────────────────────── */

function MemoryBackdrop({ style }: { style: { x: MotionValue<string> } }) {
  return (
    <>
      <motion.div
        aria-hidden
        style={style}
        className="pointer-events-none absolute inset-0 z-0 grid grid-cols-3 gap-3 p-3 opacity-[0.16] blur-[1px] sm:grid-cols-4 lg:grid-cols-6"
      >
        {[...MEMORIES, ...MEMORIES].map((m, i) => (
          <div
            key={i}
            className="relative h-full min-h-[30vh] w-full overflow-hidden rounded-xl grayscale"
          >
            <Image
              src={m.src}
              alt=""
              fill
              sizes="20vw"
              className="object-cover"
            />
          </div>
        ))}
      </motion.div>
      {/* Tints so the cutouts always pop above the memories */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-void via-void/70 to-void/30" />
      <div
        className="pointer-events-none absolute inset-0 z-[1] mix-blend-multiply"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 100%, rgba(249,205,5,0.10), transparent 60%)",
        }}
      />
    </>
  );
}

/* ───────────────────────── Banner cutout ───────────────────────── */

function BannerFigure({ p, onOpen }: { p: Player; onOpen: () => void }) {
  const a = accentMap[p.accent];
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      whileHover={{ y: -14 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group relative flex h-[68vh] w-[68vw] shrink-0 cursor-pointer flex-col items-center justify-end text-center focus:outline-none sm:w-[40vw] lg:w-[26vw]"
      aria-label={`Open ${p.name} details`}
    >
      {/* Giant cap numeral behind the cutout */}
      <span
        aria-hidden
        className={`pointer-events-none absolute top-[6%] z-0 select-none font-display text-[42vw] leading-none ${a.text} opacity-[0.12] transition-opacity duration-500 group-hover:opacity-25 sm:text-[22vw] lg:text-[16vw]`}
      >
        {p.cap}
      </span>

      {/* Floor glow under the cutout */}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-[14%] z-0 h-24 w-3/4 rounded-[100%] blur-2xl transition-all duration-500 group-hover:h-28"
        style={{ background: a.glow }}
      />

      {/* Background-free cropped portrait cutout (no card behind it) */}
      <div className="relative z-10 h-[60vh] w-full">
        <Image
          src={p.img}
          alt={`${p.name} — ${p.role}`}
          fill
          sizes="(max-width: 640px) 68vw, 26vw"
          className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:scale-[1.04]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 78%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, #000 78%, transparent 100%)",
          }}
        />
      </div>

      {/* Name plate */}
      <div className="relative z-20 -mt-2 w-full">
        <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${a.text}`}>
          {p.tag}
        </p>
        <h3 className="font-display text-4xl uppercase leading-[0.85] tracking-tightest text-bone sm:text-5xl">
          {p.name}
        </h3>
        <span
          className={`mt-3 inline-flex items-center gap-2 rounded-full border ${a.ring} px-4 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/70 transition-colors group-hover:text-bone`}
        >
          Tap to zoom
          <span aria-hidden>⤢</span>
        </span>
      </div>
    </motion.button>
  );
}

function EndPanel() {
  return (
    <div className="flex h-[68vh] w-[70vw] shrink-0 flex-col items-center justify-center px-6 text-center sm:w-[40vw]">
      <span className="font-display text-7xl uppercase leading-none tracking-tightest text-csk-yellow sm:text-8xl">
        Yellove
      </span>
      <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone/60">
        Names change. The colour never does. The Lions&apos; den waits for the
        next roar.
      </p>
    </div>
  );
}

/* ───────────────────────── Zoom modal ───────────────────────── */

function PlayerModal({
  player,
  onClose,
}: {
  player: Player;
  onClose: () => void;
}) {
  const a = accentMap[player.accent];

  // Close on Escape + lock background scroll
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${player.name} details`}
    >
      {/* Backdrop with blurred memories */}
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-void/85 backdrop-blur-xl"
      />
      <MemoryStrip />

      <motion.div
        initial={{ scale: 0.92, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.94, y: 20, opacity: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 26 }}
        className="relative z-10 grid max-h-[88svh] w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-bone/15 bg-ink/95 md:grid-cols-2"
      >
        {/* Zoomed cutout panel */}
        <div className="relative min-h-[40svh] overflow-hidden bg-gradient-to-b from-void to-ink">
          <span
            aria-hidden
            className={`pointer-events-none absolute -top-6 left-2 select-none font-display text-[18rem] leading-none ${a.text} opacity-15`}
          >
            {player.cap}
          </span>
          <Image
            src={player.img}
            alt={`${player.name} — ${player.role}`}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
          />
          <span className={`absolute bottom-0 left-0 h-1.5 w-full ${a.bg}`} />
        </div>

        {/* Details */}
        <div className="flex flex-col overflow-y-auto p-7 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p
                className={`font-mono text-xs uppercase tracking-[0.2em] ${a.text}`}
              >
                {player.tag}
              </p>
              <h3 className="mt-1 font-display text-5xl uppercase leading-[0.82] tracking-tightest text-bone sm:text-6xl">
                {player.name}
              </h3>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wide text-bone/50">
                {player.role} · {player.span}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-full border border-bone/20 px-3 py-1 font-mono text-xs text-bone/70 transition-colors hover:border-csk-yellow hover:text-csk-yellow"
            >
              Close ✕
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {player.story.map((para, i) => (
              <p key={i} className="text-sm leading-relaxed text-bone/75">
                {para}
              </p>
            ))}
          </div>

          {/* Signature lines */}
          <dl className="mt-7 grid grid-cols-3 gap-3 border-t border-bone/10 pt-6">
            {player.lines.map((l) => (
              <div key={l.k}>
                <dt className="font-mono text-[9px] uppercase tracking-wide text-bone/40">
                  {l.k}
                </dt>
                <dd
                  className={`mt-1 font-display text-base uppercase leading-tight tracking-tight ${a.text}`}
                >
                  {l.v}
                </dd>
              </div>
            ))}
          </dl>

          {/* Career numbers */}
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
            {player.career.map((c) => (
              <div key={c.k} className="border-t border-bone/10 pt-2">
                <dt className="font-mono text-[9px] uppercase tracking-wide text-bone/40">
                  {c.k}
                </dt>
                <dd className="mt-1 text-sm font-medium text-bone/85">{c.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* Thin strip of memory photos behind the modal card */
function MemoryStrip() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-1/2 z-[5] flex -translate-y-1/2 gap-4 opacity-10"
    >
      {[...MEMORIES, ...MEMORIES].map((m, i) => (
        <div
          key={i}
          className="relative h-40 w-64 shrink-0 overflow-hidden rounded-xl grayscale"
        >
          <Image src={m.src} alt="" fill sizes="256px" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

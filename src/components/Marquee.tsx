"use client";

const WORDS = [
  "WHISTLE PODU",
  "YELLOW ARMY",
  "FORTRESS CHEPAUK",
  "5× CHAMPIONS",
  "ROAR OF THE LION",
];

export default function Marquee() {
  return (
    <div
      className="relative overflow-hidden border-y border-csk-yellow/20 bg-csk-yellow py-4"
      aria-hidden
    >
      <div className="flex w-max animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {WORDS.map((w) => (
              <span
                key={`${dup}-${w}`}
                className="mx-6 font-display text-2xl uppercase tracking-tightest text-void sm:text-3xl"
              >
                {w}
                <span className="mx-6 text-void/40">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Shell from "@/components/Shell";
import PageHero from "@/components/PageHero";
import LegacyTimeline from "@/components/LegacyTimeline";

export const metadata: Metadata = {
  title: "The Legacy · 2008 → 2026 | CSK",
  description:
    "How the Chennai Super Kings evolved from a last-ball heartbreak in 2008 into a five-title dynasty — and why they are the IPL's greatest team.",
};

export default function LegacyPage() {
  return (
    <Shell>
      <PageHero
        kicker="2008 → 2026"
        title={
          <>
            The
            <br />
            <span className="text-csk-yellow">Legacy</span>
          </>
        }
        lede="A franchise born from a $1.5m gamble on a young captain became the most consistent dynasty Indian cricket has seen. This is the full evolution — every era, and the case for why they are the best."
        numeral="18"
      />
      <LegacyTimeline />
    </Shell>
  );
}

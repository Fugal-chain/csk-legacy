import type { Metadata } from "next";
import Shell from "@/components/Shell";
import PageHero from "@/components/PageHero";
import SeasonsGrid from "@/components/SeasonsGrid";

export const metadata: Metadata = {
  title: "Every Season · 2008 → 2025 | CSK",
  description:
    "A year-by-year record of every Chennai Super Kings season — finals, titles, captains and standout performers from 2008 to 2025.",
};

export default function SeasonsPage() {
  return (
    <Shell>
      <PageHero
        kicker="Year by Year"
        title={
          <>
            Every
            <br />
            <span className="text-csk-yellow">Season</span>
          </>
        }
        lede="Eighteen years, five crowns, ten finals and one two-year exile. Tap any year to relive the season — the finals, the captains, and the men who lit up Chepauk."
        numeral="08"
      />
      <SeasonsGrid />
    </Shell>
  );
}

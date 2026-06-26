import type { Metadata } from "next";
import Shell from "@/components/Shell";
import PageHero from "@/components/PageHero";
import Lions from "@/components/Lions";

export const metadata: Metadata = {
  title: "The Lions · Legends of CSK",
  description:
    "Dhoni, Raina, Jadeja, Faf, Bravo and Watson — the six legends who built the Chennai Super Kings. Tap a cutout to zoom into the story.",
};

export default function LegendsPage() {
  return (
    <Shell>
      <PageHero
        kicker="The Pride"
        title={
          <>
            The
            <br />
            <span className="text-csk-yellow">Lions</span>
          </>
        }
        lede="Six men, one yellow. Each carried the franchise on his back at some point — tap any legend to zoom in on the story, the stats, and the moment that made them immortal."
        numeral="07"
      />
      <Lions />
    </Shell>
  );
}

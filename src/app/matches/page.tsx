import type { Metadata } from "next";
import Shell from "@/components/Shell";
import PageHero from "@/components/PageHero";
import GreatMatches from "@/components/GreatMatches";

export const metadata: Metadata = {
  title: "Greatest Matches | CSK",
  description:
    "Watson's bloodied 117, Jadeja's last-ball four, the one-run final — the unforgettable matches that defined the Chennai Super Kings.",
};

export default function MatchesPage() {
  return (
    <Shell>
      <PageHero
        kicker="The Nights That Mattered"
        title={
          <>
            Greatest
            <br />
            <span className="text-csk-yellow">Matches</span>
          </>
        }
        lede="Some games stop time. A bloodied century, a last-ball four, a final lost by a single run — these are the matches the Yellow Army will tell their grandchildren about."
        numeral="VS"
      />
      <GreatMatches />
    </Shell>
  );
}

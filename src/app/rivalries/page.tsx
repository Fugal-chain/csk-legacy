import type { Metadata } from "next";
import Shell from "@/components/Shell";
import PageHero from "@/components/PageHero";
import Rivalries from "@/components/Rivalries";

export const metadata: Metadata = {
  title: "Rivalries · Head to Head | CSK",
  description:
    "CSK vs MI, RCB and KKR — the matchups and finals that define the Chennai Super Kings' fiercest rivalries.",
};

export default function RivalriesPage() {
  return (
    <Shell>
      <PageHero
        kicker="Head to Head"
        title={
          <>
            The
            <br />
            <span className="text-csk-yellow">Rivalries</span>
          </>
        }
        lede="Every dynasty is forged against worthy foes. Mumbai for the titles, RCB for the noise, KKR for the knockouts — the matchups that make a CSK season."
        numeral="H2H"
      />
      <Rivalries />
    </Shell>
  );
}

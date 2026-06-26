import type { Metadata } from "next";
import Shell from "@/components/Shell";
import PageHero from "@/components/PageHero";
import Trophies from "@/components/Trophies";
import TrophyGallery from "@/components/TrophyGallery";

export const metadata: Metadata = {
  title: "Trophy Room | CSK",
  description:
    "Seven nights of silverware — 5 IPL titles and 2 Champions League T20 crowns. Inside the Chennai Super Kings trophy room.",
};

export default function TrophiesPage() {
  return (
    <Shell>
      <PageHero
        kicker="The Silverware"
        title={
          <>
            Trophy
            <br />
            <span className="text-csk-yellow">Room</span>
          </>
        }
        lede="Five IPL titles. Two Champions League T20 crowns. Ten finals. This is the most decorated cabinet in the IPL — and the chase for a sixth star is on."
        numeral="V"
      />
      <Trophies />
      <TrophyGallery />
    </Shell>
  );
}

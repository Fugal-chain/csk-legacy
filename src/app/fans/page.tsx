import type { Metadata } from "next";
import Shell from "@/components/Shell";
import PageHero from "@/components/PageHero";
import FanCulture from "@/components/FanCulture";

export const metadata: Metadata = {
  title: "Yellow Army · Fan Culture | CSK",
  description:
    "Whistle Podu, Yellove and Fortress Chepauk — inside the loyalty and craze of the CSK Yellow Army, the most devoted fanbase in the IPL.",
};

export default function FansPage() {
  return (
    <Shell>
      <PageHero
        kicker="Whistle Podu"
        title={
          <>
            The Yellow
            <br />
            <span className="text-csk-yellow">Army</span>
          </>
        }
        lede="A fanbase that grew louder during a two-year exile. From Chepauk to Dubai, away grounds turn yellow when CSK arrive. This is the craze, the rituals, and the twelfth man that wins knockouts."
        numeral="❤"
      />
      <FanCulture />
    </Shell>
  );
}

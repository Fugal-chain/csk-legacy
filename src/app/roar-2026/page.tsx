import type { Metadata } from "next";
import Shell from "@/components/Shell";
import PageHero from "@/components/PageHero";
import Roar2026 from "@/components/Roar2026";

export const metadata: Metadata = {
  title: "Roar 2026 · The Next Chapter | CSK",
  description:
    "Roar 2026 — the next era of the Chennai Super Kings. A new guard around the eternal Thala, chasing a record sixth IPL title.",
};

export default function Roar2026Page() {
  return (
    <Shell>
      <PageHero
        kicker="The Next Chapter"
        title={
          <>
            Roar
            <br />
            <span className="text-csk-yellow">2026</span>
          </>
        }
        lede="Eighteen years in, the Lion isn't done. A new generation rises around the eternal core — and the whole machine is now pointed at an unprecedented sixth crown."
        numeral="VI"
      />
      <Roar2026 />
    </Shell>
  );
}

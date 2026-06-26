import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import Explore from "@/components/Explore";
import Eras from "@/components/Eras";
import Trophies from "@/components/Trophies";
import Lions from "@/components/Lions";
import Anthem from "@/components/Anthem";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Explore />
        <Eras />
        <Trophies />
        <Lions />
        <Anthem />
      </main>
      <Footer />
    </SmoothScroll>
  );
}

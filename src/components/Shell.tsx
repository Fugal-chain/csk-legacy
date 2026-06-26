import type { ReactNode } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

// Shared chrome (smooth-scroll + nav + footer) for every interior page.
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <Nav />
      <main>{children}</main>
      <Footer />
    </SmoothScroll>
  );
}

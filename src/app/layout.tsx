import type { Metadata } from "next";
import { Anton, Sora, Space_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const mono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CSK — Roar of the Lion | Chennai Super Kings Legacy",
  description:
    "An animated tribute to the legacy of the Chennai Super Kings — five titles, ten finals, and the loudest yellow on earth.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${anton.variable} ${sora.variable} ${mono.variable}`}>
      <head>
        {/*
          GitHub Pages deep-link restorer. Pairs with public/404.html:
          when Pages 404s a deep link (e.g. /csk-legacy/legends/), the 404 shim
          redirects to /csk-legacy/?/legends and this snippet rewrites the URL
          back to /csk-legacy/legends before Next hydrates the router.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var l=window.location;if(l.search[1]==="/"){var decoded=l.search.slice(1).split("&").map(function(s){return s.replace(/~and~/g,"&")}).join("?");window.history.replaceState(null,null,l.pathname.slice(0,-1)+decoded+l.hash)}})();`,
          }}
        />
      </head>
      <body className="grain font-sans antialiased">{children}</body>
    </html>
  );
}

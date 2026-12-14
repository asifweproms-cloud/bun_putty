import type { Metadata } from "next";
import { Archivo, Newsreader, Oswald } from "next/font/google";
import "./globals.css";

const oswald = Oswald({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "500"],
  variable: "--font-accent",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bunandpatty.ca"),
  title: "Bun & Patty — Freshly Made Burgers · ByWard Market, Ottawa",
  description:
    "Smash burgers, crispy chicken, house-cut fries and loaded bowls in Ottawa's ByWard Market. 100% AAA beef ground fresh daily. Any burger + side = free drink. 293 Dalhousie Street, Unit 101.",
  openGraph: {
    title: "Bun & Patty — Freshly Made Burgers · ByWard Market, Ottawa",
    description:
      "Smashed to order in the ByWard Market. Any burger + side = free drink. Visit us at 293 Dalhousie Street, Unit 101, Ottawa.",
    type: "website",
    locale: "en_CA",
    images: [{ url: "/images/hero-combo.jpg", width: 1672, height: 941, alt: "Bun & Patty combo burger with fries and cola" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${oswald.variable} ${archivo.variable} ${newsreader.variable}`}>
      <body>{children}</body>
    </html>
  );
}

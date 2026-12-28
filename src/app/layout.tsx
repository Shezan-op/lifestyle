import type { Metadata, Viewport } from "next";
import {
  Barlow_Condensed,
  Cormorant_Garamond,
  DM_Sans,
  Fraunces,
  Manrope,
  Playfair_Display,
  Space_Grotesk,
} from "next/font/google";

import "@/styles/global.css";
import "@/styles/atlas.css";
import "@/styles/taarika.css";
import "@/styles/ovelle.css";
import "@/styles/roveo.css";
import "@/styles/niva.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fraunces",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "The Everyday Atlas — Multi-Brand Lifestyle Experience Portfolio",
  description:
    "A curated collection of four distinct lifestyle brands, identities and digital experiences: Taarika Loom, Ovelle Skin, Roveo, and Niva Objects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVars = [
    cormorant.variable,
    dmSans.variable,
    fraunces.variable,
    manrope.variable,
    barlowCondensed.variable,
    spaceGrotesk.variable,
    playfair.variable,
  ].join(" ");

  return (
    <html lang="en" className={fontVars}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

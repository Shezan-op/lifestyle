import type { Metadata, Viewport } from "next";

import "@/styles/global.css";
import "@/styles/atlas.css";
import "@/styles/taarika.css";
import "@/styles/ovelle.css";
import "@/styles/roveo.css";
import "@/styles/niva.css";
import "@/styles/concepts.css";
import "@/styles/transitions.css";
import { BrandTransitionProvider } from "@/components/transitions/BrandTransitionProvider";
import { LenisProvider } from "@/components/common/LenisProvider";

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

const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?" +
  "family=Barlow+Condensed:wght@600;700;800&" +
  "family=Cormorant+Garamond:wght@400;500;600;700&" +
  "family=DM+Sans:wght@400;500;600;700&" +
  "family=Manrope:wght@400;500;600;700&" +
  "family=Playfair+Display:wght@400;500;600;700&" +
  "family=Space+Grotesk:wght@400;500;600;700&" +
  "display=swap";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <LenisProvider>
          <BrandTransitionProvider>{children}</BrandTransitionProvider>
        </LenisProvider>
      </body>
    </html>
  );
}

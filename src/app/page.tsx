import type { Metadata } from "next";
import { AtlasPageClient } from "@/components/pages/AtlasPageClient";

export const metadata: Metadata = {
  title: "The Everyday Atlas — Four Worlds. Distinct Identities.",
  description:
    "Explore Taarika Loom, Ovelle Skin, Roveo, and Niva Objects — four independently art-directed lifestyle brand experiences.",
};

export default function HomePage() {
  return <AtlasPageClient />;
}

import type { Metadata } from "next";
import { RoveoPageClient } from "@/components/pages/RoveoPageClient";

export const metadata: Metadata = {
  title: "Roveo — Made to Move. Designed to Stand Out.",
  description:
    "Contemporary everyday footwear built for movement and individual expression.",
};

export default function RoveoPage() {
  return <RoveoPageClient />;
}

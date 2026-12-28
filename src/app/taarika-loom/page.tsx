import type { Metadata } from "next";
import { TaarikaPageClient } from "@/components/pages/TaarikaPageClient";

export const metadata: Metadata = {
  title: "Taarika Loom — Tradition, Reimagined for Today",
  description:
    "Contemporary Indian ethnic clothing inspired by craft, culture and the beauty of everyday dressing.",
};

export default function TaarikaLoomPage() {
  return <TaarikaPageClient />;
}

import type { Metadata } from "next";
import { OvellePageClient } from "@/components/pages/OvellePageClient";

export const metadata: Metadata = {
  title: "Ovelle Skin — Less Noise. More Thoughtful Skincare.",
  description:
    "Thoughtful modern skincare essentials designed to bring more clarity to everyday care.",
};

export default function OvelleSkinPage() {
  return <OvellePageClient />;
}

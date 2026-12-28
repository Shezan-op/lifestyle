import type { Metadata } from "next";
import { NivaPageClient } from "@/components/pages/NivaPageClient";

export const metadata: Metadata = {
  title: "Niva Objects — Make Space for Beautiful Everyday Things",
  description:
    "Thoughtful ceramics, lighting, tableware and living objects for warm contemporary homes.",
};

export default function NivaObjectsPage() {
  return <NivaPageClient />;
}

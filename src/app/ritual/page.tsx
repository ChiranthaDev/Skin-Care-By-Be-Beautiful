import type { Metadata } from "next";
import RitualFinder from "@/components/RitualFinder";

export const metadata: Metadata = { title: "Find my ritual", description: "Three quick questions to find the Ishanio products for your skin or hair." };

export default function RitualPage() {
  return <RitualFinder />;
}

import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: getLocalizedAlternates("/services"),
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}

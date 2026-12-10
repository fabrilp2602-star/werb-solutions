import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: getLocalizedAlternates("/terms"),
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

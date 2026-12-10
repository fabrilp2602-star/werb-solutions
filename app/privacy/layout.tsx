import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: getLocalizedAlternates("/privacy"),
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}

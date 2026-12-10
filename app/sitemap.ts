import type { MetadataRoute } from "next";
import { getLocalizedAlternates, SITE_ORIGIN } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_ORIGIN;
  const lastModified = new Date();

  return [
    {
      url: `${baseUrl}`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
      alternates: { languages: getLocalizedAlternates("/").languages },
    },
    {
      url: `${baseUrl}/services`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: { languages: getLocalizedAlternates("/services").languages },
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
      alternates: { languages: getLocalizedAlternates("/privacy").languages },
    },
    {
      url: `${baseUrl}/terms`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
      alternates: { languages: getLocalizedAlternates("/terms").languages },
    },
  ];
}

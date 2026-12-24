import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  return [
    {
      url: baseUrl,
      lastModified: "2026-12-24",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/kitaplik`,
      lastModified: "2026-12-24",
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}

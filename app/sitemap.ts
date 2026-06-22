import type { MetadataRoute } from "next";

const SITE_URL = "https://threatwire.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "hourly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/donate`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/feed.xml`,
      lastModified,
      changeFrequency: "hourly",
      priority: 0.8,
    },
  ];
}

import type { MetadataRoute } from "next";
import { siteUrl } from "../config/site";

const lastModified = "2027-01-01";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/products`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}

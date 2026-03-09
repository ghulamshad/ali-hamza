import { MetadataRoute } from "next";
import { defaultBaseUrl } from "./seo-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: defaultBaseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 1,
    },
  ];
}

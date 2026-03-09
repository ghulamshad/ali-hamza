import { MetadataRoute } from "next";
import { defaultBaseUrl } from "./seo-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${defaultBaseUrl}/sitemap.xml`,
  };
}

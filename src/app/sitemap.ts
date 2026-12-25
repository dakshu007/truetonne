import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: site.checkedOn, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/privacy`, lastModified: site.checkedOn, changeFrequency: "yearly", priority: 0.2 },
  ];
}

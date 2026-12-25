import type { MetadataRoute } from "next";
import { at, seo, site } from "@/config/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: seo.description,
    start_url: at("/"),
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: at("/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: at("/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}

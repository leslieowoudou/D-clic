import type { MetadataRoute } from "next";
import { brand } from "@/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brand.name,
    short_name: brand.name,
    description: brand.description,
    start_url: "/parcours",
    display: "standalone",
    background_color: "#0e0e11",
    theme_color: brand.themeColor,
    lang: "fr",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}

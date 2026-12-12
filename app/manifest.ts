import type { MetadataRoute } from "next"

import { BRAND_NAME, SITE_DESCRIPTION } from "@/data/portfolio"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND_NAME} — Hanson Nuertey`,
    short_name: BRAND_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf8",
    theme_color: "#1a1a1f",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  }
}

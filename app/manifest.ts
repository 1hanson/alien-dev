import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ALIEN.DEV — Hanson Nuertey",
    short_name: "ALIEN.DEV",
    description:
      "AI Developer, Web Developer, Prompt Engineer & Designer. I build AI websites and AI UGC ads that sell.",
    start_url: "/",
    display: "standalone",
    background_color: "#080808",
    theme_color: "#080808",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  }
}
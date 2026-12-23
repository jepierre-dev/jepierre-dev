import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.name} — ${PROFILE.role}`,
    short_name: PROFILE.name,
    description: PROFILE.subheadline,
    start_url: "/",
    display: "standalone",
    background_color: "#F4F3EE",
    theme_color: "#0D0D0D",
    lang: "es-CO",
    categories: ["portfolio", "developer", "technology"],
    icons: [
      {
        src: "/brand/jp-monogram-light.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}

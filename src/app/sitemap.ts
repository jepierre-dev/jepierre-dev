import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/profile";
import { CASE_STUDIES } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: PROFILE.domain, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...CASE_STUDIES.map((cs) => ({
      url: `${PROFILE.domain}/work/${cs.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];
}

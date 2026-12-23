import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/profile";
import { CASE_STUDIES } from "@/data/projects";

const LAST_MODIFIED = new Date("2026-12-22T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: PROFILE.domain,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...CASE_STUDIES.map((cs) => ({
      url: `${PROFILE.domain}/work/${cs.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${PROFILE.domain}/llms.txt`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${PROFILE.domain}/llms-full.txt`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}

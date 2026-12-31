import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes: MetadataRoute.Sitemap = projects
    // External-only projects (e.g. Tempo) have no internal page.
    .filter((p) => !p.externalUrl)
    .map((p) => ({
      url: `${SITE_URL}/projects/${p.id}`,
      changeFrequency: "yearly",
      priority: 0.8,
    }));

  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.7 },
    ...projectRoutes,
  ];
}

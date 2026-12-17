import type { MetadataRoute } from "next";
import { templates } from "@/data/templates";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://ita-agency.vercel.app"
  ).replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/license`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/login`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];

  const templateRoutes: MetadataRoute.Sitemap = templates.flatMap((t) => [
    {
      url: `${baseUrl}/templates/${t.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/preview/${t.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    },
  ]);

  return [...staticRoutes, ...templateRoutes];
}

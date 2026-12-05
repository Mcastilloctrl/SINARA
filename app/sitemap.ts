import type { MetadataRoute } from "next";
import { publishedItems as items } from "@/lib/content";
import { siteUrl as baseUrl } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date("2026-11-16T00:00:00.000Z");
  return [
    { url: baseUrl, lastModified: updated, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/especialidades/`, lastModified: new Date("2026-12-03T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/tecnologia/`, lastModified: new Date("2026-12-03T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.8 },
    ...items.map((item) => ({ url: `${baseUrl}/detalles/${item.id}/`, lastModified: updated, changeFrequency: "monthly" as const, priority: 0.65 })),
  ];
}

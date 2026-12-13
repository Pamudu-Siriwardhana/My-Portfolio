import type { MetadataRoute } from "next";
import { projects, siteUrl } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: siteUrl, lastModified: now, changeFrequency: "monthly", priority: 1, images: [`${siteUrl}/images/profile.jpg`] },
    ...projects.map((p) => ({
      url: `${siteUrl}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.8,
      ...(p.image && { images: [`${siteUrl}${p.image}`] }),
    })),
  ];
}

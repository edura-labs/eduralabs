import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/work";

// A fixed date (not new Date()) keeps the sitemap stable between builds. Bump it when content changes.
const lastModified = "2026-12-11";
const url = (path: string) => `${site.meta.url}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: url("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    { url: url("/work"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...projects.filter((p) => p.status === "live").map((p) => ({ url: url(`/work/${p.slug}`), lastModified, changeFrequency: "yearly" as const, priority: 0.8 })),
    { url: url("/about"), lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: url("/launchpad"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/contact"), lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: url("/privacy"), lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}

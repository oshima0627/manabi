import type { MetadataRoute } from "next";
import { categories, courses, coursesOfCategory, site } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-23";
  const urls: MetadataRoute.Sitemap = [
    { url: site.origin + "/", lastModified, changeFrequency: "weekly", priority: 1 },
    { url: site.origin + "/simulator/", lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
  for (const c of categories) {
    if (coursesOfCategory(c.slug).length === 0) continue;
    urls.push({ url: site.origin + "/categories/" + c.slug + "/", lastModified, changeFrequency: "weekly", priority: 0.8 });
  }
  for (const c of courses) {
    urls.push({ url: site.origin + "/courses/" + c.slug + "/", lastModified, changeFrequency: "weekly", priority: 0.7 });
  }
  for (const p of ["/guide/", "/about/", "/privacy/"]) {
    urls.push({ url: site.origin + p, lastModified, changeFrequency: "monthly", priority: 0.4 });
  }
  return urls;
}

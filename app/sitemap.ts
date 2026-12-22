import type { MetadataRoute } from "next";
import { SEO } from "@/app/_constants/seo";
import { SITE } from "@/app/_constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return SEO.publicPages.map((page) => ({
    url: new URL(page.path, SITE.url).toString(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}

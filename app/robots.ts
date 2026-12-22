import type { MetadataRoute } from "next";
import { SEO } from "@/app/_constants/seo";
import { SITE } from "@/app/_constants/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: [...SEO.privatePaths] },
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}

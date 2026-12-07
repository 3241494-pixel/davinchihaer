import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

/**
 * Пока siteConfig.indexable = false, страницы закрыты через noindex, а не
 * через Disallow: поисковик должен видеть запрет на самих страницах.
 * Строка Sitemap выводится всегда (решение владельца, 2026-12-07).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/ru/dev/", "/en/dev/", "/ka/dev/"],
    },
    sitemap: new URL("/sitemap.xml", siteConfig.url).toString(),
  };
}

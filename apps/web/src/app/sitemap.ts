import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/api";
import { NAV, SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = NAV.map((item) => ({
    url: `${SITE_URL}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.7,
  }));
  // Les articles ont pour URL canonique l'original sur geomatick.com : ils ne sont pas listés ici.
  const articles = await getArticles(1).catch(() => []);
  if (articles[0]) pages[0].lastModified = articles[0].publishedAt;
  return pages;
}

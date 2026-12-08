import type { Metadata } from "next";
import { ArticleCard } from "@/components/article-card";
import { PageHeader } from "@/components/page-header";
import { getArticles } from "@/lib/api";

export const metadata: Metadata = {
  title: "Articles",
  description: "Articles de géomatique : QGIS, PostGIS, webmapping, télédétection, IA et SIG, portraits de géomaticiens.",
  alternates: { canonical: "/articles" },
};

export default async function ArticlesPage() {
  const articles = await getArticles(100);

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Articles"
        intro={
          <>
            Tutoriels SIG, retours d&apos;expérience et portraits, publiés à l&apos;origine sur{" "}
            <a href="https://www.geomatick.com" className="font-semibold text-brand-light hover:underline" target="_blank" rel="noopener">
              Geomatick
            </a>
            .
          </>
        }
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
      </div>
    </>
  );
}

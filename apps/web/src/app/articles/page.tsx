import { BookOpen, ExternalLink } from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { getArticles } from "@/lib/api";
import { pageMetadata } from "@/lib/metadata";
import { blogListing, breadcrumb } from "@/lib/schema";
import { GEOMATICK_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Articles de géomatique",
  description:
    "Tutoriels QGIS et PostGIS, webmapping 3D, IA générative et SIG, portraits de géomaticiens : les articles de Florian DELAHAYE.",
  path: "/articles",
});

export default async function ArticlesPage() {
  const articles = await getArticles(100);

  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Articles", path: "/articles" }])} />
      <JsonLd data={blogListing(articles)} />
      <PageHeader
        icon={BookOpen}
        eyebrow="Blog"
        title="Articles"
        intro={
          <>
            Tutoriels SIG, retours d&apos;expérience et portraits, publiés à l&apos;origine sur{" "}
            <a
              href={GEOMATICK_URL}
              className="inline-flex items-center gap-1 font-semibold text-brand-light hover:underline"
              target="_blank"
              rel="noopener"
            >
              Geomatick <ExternalLink size={14} aria-hidden />
            </a>
            .
          </>
        }
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <ArticleCard key={a.slug} article={a} headingLevel="h2" />
        ))}
      </div>
    </>
  );
}

import { ArrowUpRight, Building2, Newspaper, Rss } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { NewsCard } from "@/components/news-card";
import { PageHeader } from "@/components/page-header";
import { getNews } from "@/lib/api";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumb, url } from "@/lib/schema";
import { GEOMAZONE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Actualités de GEOMAZONE",
  description:
    "Les actualités de GEOMAZONE, la société d'ingénierie géomatique de Florian DELAHAYE : bilans, agréments, projets SIG et veille géomatique.",
  path: "/actualites",
});

export default async function ActualitesPage() {
  const news = await getNews(50);

  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Actualités", path: "/actualites" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          url: url("/actualites"),
          name: "Actualités de GEOMAZONE",
          itemListElement: news.map((n, i) => ({ "@type": "ListItem", position: i + 1, url: n.url, name: n.title })),
        }}
      />
      <PageHeader
        icon={Newspaper}
        eyebrow="Actualités"
        title="Actualités de GEOMAZONE"
        intro="Bilans, agréments, projets et veille de GEOMAZONE, la société d'ingénierie géomatique que je préside depuis 2021."
      />
      <div className="mx-auto max-w-6xl px-5 py-12">
        {news.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((n) => (
              <NewsCard key={n.url} item={n} headingLevel="h2" />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-black/5 bg-white p-6 text-muted">
            Les actualités sont momentanément indisponibles. Retrouvez-les directement sur{" "}
            <a href={`${GEOMAZONE_URL}/actualites`} className="font-semibold text-brand-light hover:underline">
              geomazone.com
            </a>
            .
          </p>
        )}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href={`${GEOMAZONE_URL}/actualites`}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-light"
          >
            <Building2 size={18} aria-hidden /> Toutes les actualités sur geomazone.com <ArrowUpRight size={16} aria-hidden />
          </a>
          <a
            href={`${GEOMAZONE_URL}/feed`}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand/20 px-5 py-3 font-semibold text-brand hover:bg-brand/5"
          >
            <Rss size={18} aria-hidden /> Flux RSS
          </a>
        </div>
      </div>
    </>
  );
}

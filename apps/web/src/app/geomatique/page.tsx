import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { getArticles } from "@/lib/api";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Géomatique",
  description: "Parcours de Florian DELAHAYE en géomatique : doctorat, bureaux d'études, Geomatick, Banque mondiale, GEOMAZONE.",
  alternates: { canonical: "/geomatique" },
};

const TIMELINE = [
  {
    year: "2013",
    text: "Passionné par les technologies liées à l'information géographique, j'obtiens un Doctorat en géographie traitant de l'analyse des précipitations par satellite en Amazonie brésilienne.",
  },
  {
    year: "2013 – 2017",
    text: "Je travaille comme géomaticien au sein de deux structures avec des missions d'intérêt public : le Conservatoire d'espaces naturels de Poitou-Charentes puis le bureau d'études E3C / Safer Champagne-Ardenne.",
  },
  {
    year: "2016",
    text: "Je lance Geomatick, blog et communauté en ligne sur les technologies SIG open source (aujourd'hui plus de 800 utilisateurs et 1 900 abonnés).",
  },
  {
    year: "2017",
    text: "Je crée une activité d'ingénierie géomatique appelée Geomatick afin d'apporter mon expérience en SIG et télédétection aux acteurs publics et privés.",
  },
  {
    year: "2019",
    text: "J'obtiens le certificat de télépilote de drone pour proposer des services de traitement d'images aériennes. Début des missions en Guinée-Bissau avec Univers-Sel.",
  },
  {
    year: "2020",
    text: "En parallèle de mon activité, je deviens consultant en géomatique pour la Banque mondiale (Cap-Vert, puis Mauritanie), jusqu'en 2026.",
  },
  {
    year: "2021",
    text: "Je crée la SAS GEOMAZONE, qui remplace la micro-entreprise Geomatick : SIG communaux à Mayotte, SIG foncier de l'EPF PACA, plateforme Karthesys…",
  },
  {
    year: "Aujourd'hui",
    text: "J'enseigne les serveurs cartographiques (ENSG-IGN, ESIPE) et je forme des équipes en France et en Afrique sur toute la chaîne géomatique.",
  },
];

export default async function GeomatiquePage() {
  const articles = await getArticles();

  return (
    <>
      <PageHeader eyebrow="Parcours" title="Géomatique" intro="De la recherche en télédétection à l'ingénierie géomatique au service des territoires." />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 lg:grid-cols-[1fr_380px]">
        <section aria-labelledby="parcours">
          <h2 id="parcours" className="sr-only">
            Parcours
          </h2>
          <ol className="relative border-l-2 border-brand/15">
            {TIMELINE.map((step) => (
              <li key={step.year} className="mb-8 ml-6">
                <span className="absolute -left-[9px] mt-1.5 size-4 rounded-full border-2 border-white bg-accent" aria-hidden />
                <p className="font-semibold text-brand">{step.year}</p>
                <p className="mt-1 leading-relaxed text-foreground/85">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-foreground/85">
            Découvrir la société :{" "}
            <a href="https://geomazone.com" className="font-semibold text-brand-light hover:underline" target="_blank" rel="noopener">
              SAS GEOMAZONE
            </a>
          </p>
        </section>

        <aside aria-labelledby="blog" className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 id="blog" className="text-lg font-bold text-brand">
              Mon blog
            </h2>
            <p className="mt-1 text-sm text-muted">Je partage des idées et des expériences dans le domaine de la géomatique.</p>
            <ul className="mt-4 divide-y divide-black/5">
              {articles.map((a) => (
                <li key={a.slug} className="py-3">
                  <Link href={`/articles/${a.slug}`} className="font-medium leading-snug text-foreground hover:text-brand-light">
                    {a.title}
                  </Link>
                  <p className="mt-0.5 text-xs text-muted">{formatDate(a.publishedAt)}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}

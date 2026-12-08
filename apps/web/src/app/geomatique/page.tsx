import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  ExternalLink,
  Globe2,
  GraduationCap,
  Map,
  Plane,
  Presentation,
  Rocket,
  Server,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { getArticles } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumb } from "@/lib/schema";
import { GEOMAZONE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Géomatique : mon parcours",
  description:
    "Parcours de Florian DELAHAYE en géomatique : thèse en télédétection, bureaux d'études, blog Geomatick, Banque mondiale et création de GEOMAZONE.",
  path: "/geomatique",
});

const TIMELINE: { year: string; icon: LucideIcon; text: string }[] = [
  {
    year: "2013",
    icon: GraduationCap,
    text: "Passionné par les technologies liées à l'information géographique, j'obtiens un Doctorat en géographie traitant de l'analyse des précipitations par satellite en Amazonie brésilienne.",
  },
  {
    year: "2013 – 2017",
    icon: Briefcase,
    text: "Je travaille comme géomaticien au sein de deux structures avec des missions d'intérêt public : le Conservatoire d'espaces naturels de Poitou-Charentes puis le bureau d'études E3C / Safer Champagne-Ardenne.",
  },
  {
    year: "2016",
    icon: BookOpen,
    text: "Je lance Geomatick, blog et communauté en ligne sur les technologies SIG open source (aujourd'hui plus de 800 utilisateurs et 1 900 abonnés).",
  },
  {
    year: "2017",
    icon: Rocket,
    text: "Je crée une activité d'ingénierie géomatique appelée Geomatick afin d'apporter mon expérience en SIG et télédétection aux acteurs publics et privés.",
  },
  {
    year: "2019",
    icon: Plane,
    text: "J'obtiens le certificat de télépilote de drone pour proposer des services de traitement d'images aériennes. Début des missions en Guinée-Bissau avec Univers-Sel.",
  },
  {
    year: "2020",
    icon: Globe2,
    text: "En parallèle de mon activité, je deviens consultant en géomatique pour la Banque mondiale (Cap-Vert, puis Mauritanie), jusqu'en 2026.",
  },
  {
    year: "2021",
    icon: Building2,
    text: "Je crée la SAS GEOMAZONE, qui remplace la micro-entreprise Geomatick : SIG communaux à Mayotte, SIG foncier de l'EPF PACA, plateforme Karthesys…",
  },
  {
    year: "2026",
    icon: Server,
    text: "Je fonde KerZata, éditeur de plateformes SaaS B2B (données en temps réel, automatisation des flux métier), dont NoteUrba : la note de renseignements d'urbanisme de toute parcelle en France.",
  },
  {
    year: "Aujourd'hui",
    icon: Presentation,
    text: "J'enseigne les serveurs cartographiques (ENSG-IGN, ESIPE) et je forme des équipes en France et en Afrique sur toute la chaîne géomatique.",
  },
];

export default async function GeomatiquePage() {
  const articles = await getArticles();

  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Géomatique", path: "/geomatique" }])} />
      <PageHeader
        icon={Map}
        eyebrow="Parcours"
        title="Géomatique"
        intro="De la recherche en télédétection à l'ingénierie géomatique au service des territoires."
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 lg:grid-cols-[1fr_380px]">
        <section aria-labelledby="parcours">
          <h2 id="parcours" className="flex items-center gap-2 text-xl font-bold text-brand">
            <Award size={22} className="text-accent" aria-hidden /> Les grandes étapes
          </h2>
          <ol className="relative mt-8 border-l-2 border-brand/15">
            {TIMELINE.map(({ year, icon: Icon, text }) => (
              <li key={year} className="mb-8 ml-8">
                <span
                  className="absolute -left-[17px] flex size-8 items-center justify-center rounded-full border-2 border-white bg-brand text-accent shadow"
                  aria-hidden
                >
                  <Icon size={15} />
                </span>
                <p className="font-semibold text-brand">{year}</p>
                <p className="mt-1 leading-relaxed text-foreground/85">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-foreground/85">
            Découvrir la société :{" "}
            <a
              href={GEOMAZONE_URL}
              className="inline-flex items-center gap-1 font-semibold text-brand-light hover:underline"
              target="_blank"
              rel="noopener"
            >
              <Building2 size={16} aria-hidden /> SAS GEOMAZONE <ExternalLink size={14} aria-hidden />
            </a>
          </p>
        </section>

        <aside aria-labelledby="blog" className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 id="blog" className="flex items-center gap-2 text-lg font-bold text-brand">
              <BookOpen size={20} className="text-accent" aria-hidden /> Mon blog
            </h2>
            <p className="mt-1 text-sm text-muted">Je partage des idées et des expériences dans le domaine de la géomatique.</p>
            <ul className="mt-4 divide-y divide-black/5">
              {articles.map((a) => (
                <li key={a.slug} className="py-3">
                  <Link href={`/articles/${a.slug}`} className="font-medium leading-snug text-foreground hover:text-brand-light">
                    {a.title}
                  </Link>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                    <CalendarDays size={12} aria-hidden /> {formatDate(a.publishedAt)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}

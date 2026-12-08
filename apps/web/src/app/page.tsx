import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CalendarCheck,
  Database,
  FileText,
  Globe2,
  GraduationCap,
  Map,
  Newspaper,
  Plane,
  Satellite,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { NewsCard } from "@/components/news-card";
import { getArticles, getNews } from "@/lib/api";
import { pageMetadata } from "@/lib/metadata";
import { COMPANIES, GEOMAZONE_URL, KERZATA_URL, PORTRAIT, SITE_NAME } from "@/lib/site";

export const metadata = pageMetadata({
  title: `${SITE_NAME} - Docteur en géographie, expert SIG`,
  description:
    "Florian DELAHAYE, docteur en géographie et consultant en géomatique (SIG, télédétection, drone, PostGIS). Président de GEOMAZONE et KerZata.",
  path: "/",
  absoluteTitle: true,
});

const EXPERTISES = [
  {
    icon: Satellite,
    title: "Télédétection",
    text: "Suivi de l'occupation des sols, du couvert végétal et des aménagements à partir d'images Sentinel, Landsat et très haute résolution.",
  },
  {
    icon: Plane,
    title: "Imagerie drone",
    text: "Protocoles d'acquisition, orthophotographies, MNT/MNE et formation de télépilotes (certificat DGAC).",
  },
  {
    icon: Database,
    title: "Bases de données et IDG",
    text: "PostgreSQL/PostGIS de plusieurs centaines de Go, GeoServer, QGIS Server / Lizmap, flux OGC.",
  },
  {
    icon: Map,
    title: "SIG et webSIG",
    text: "Analyse spatiale, cartographie automatisée, tableaux de bord et applications web cartographiques.",
  },
  {
    icon: Users,
    title: "Formation",
    text: "QGIS, PostGIS, serveurs cartographiques et télédétection, en entreprise et en école d'ingénieurs (ENSG-IGN, ESIPE).",
  },
  {
    icon: Globe2,
    title: "Projets internationaux",
    text: "Banque mondiale, Union européenne, AFD : missions au Cap-Vert, en Guinée-Bissau, en Mauritanie et au Sénégal.",
  },
];

const FIGURES = [
  { icon: CalendarCheck, value: "17 ans", label: "d'expérience en géomatique" },
  { icon: Award, value: "2017", label: "consultant indépendant" },
  { icon: Building2, value: "2", label: "sociétés fondées : GEOMAZONE et KerZata" },
  { icon: Globe2, value: "4 pays", label: "d'Afrique de l'Ouest accompagnés" },
];

const SHORTCUTS = [
  { href: "/curriculum-vitae", icon: FileText, title: "Curriculum Vitae", text: "Expériences, formation, compétences." },
  { href: "/publications-scientifiques", icon: GraduationCap, title: "Publications", text: "Recherche en télédétection et climatologie." },
  { href: "/articles", icon: BookOpen, title: "Articles", text: "Tutoriels SIG et retours d'expérience." },
];

export default async function HomePage() {
  const [articles, news] = await Promise.all([getArticles(3), getNews(3)]);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <Image src="/images/hero.webp" alt="" fill priority sizes="100vw" className="hero-zoom -z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand/95 via-brand/80 to-brand/30" />
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 sm:py-28 md:flex-row md:items-center">
          <Image
            src={PORTRAIT}
            alt="Portrait de Florian DELAHAYE"
            width={200}
            height={200}
            priority
            className="size-36 rounded-full border-4 border-white/80 object-cover shadow-xl sm:size-44"
          />
          <div className="max-w-2xl text-white">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent">
              <Sparkles size={16} aria-hidden /> Site personnel
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Florian DELAHAYE</h1>
            <p className="mt-3 text-xl text-white/90">Docteur en géographie · Expert SIG, télédétection et imagerie aérienne</p>
            <p className="mt-6 leading-relaxed text-white/85">
              Bienvenue sur mon site personnel. Spécialiste des systèmes d&apos;information géographique (SIG) et de la
              télédétection, je suis consultant en géomatique depuis 2017 et président de la{" "}
              <a href={GEOMAZONE_URL} className="font-semibold text-accent hover:underline" target="_blank" rel="noopener">
                SAS GEOMAZONE
              </a>{" "}
              fondée en 2021 et de la{" "}
              <a href={KERZATA_URL} className="font-semibold text-accent hover:underline" target="_blank" rel="noopener">
                SAS KERZATA
              </a>
              , éditeur de plateformes SaaS, créée en 2026. J&apos;ai également été consultant de la Banque mondiale de 2020 à
              2026.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/curriculum-vitae"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-brand shadow hover:brightness-105"
              >
                <FileText size={18} aria-hidden /> Voir mon CV
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-3 font-semibold text-white hover:bg-white/10"
              >
                <Send size={18} aria-hidden /> Me contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14" aria-label="Chiffres clés">
        <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {FIGURES.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center rounded-xl border border-black/5 bg-white p-5 text-center shadow-sm">
              <Icon size={24} className="text-accent" aria-hidden />
              <dt className="sr-only">{label}</dt>
              <dd className="mt-2 text-3xl font-bold text-brand">{value}</dd>
              <dd className="mt-1 text-sm text-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-6">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-brand">
          <Sparkles size={24} className="text-accent" aria-hidden /> Domaines d&apos;expertise
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERTISES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-black/5 bg-white p-6 shadow-sm transition hover:shadow-md">
              <span className="flex size-12 items-center justify-center rounded-xl bg-brand/5 text-brand-light">
                <Icon size={26} aria-hidden />
              </span>
              <h3 className="mt-4 font-semibold text-brand">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6">
          <Link href="/geomatique" className="inline-flex items-center gap-1.5 font-semibold text-brand-light hover:underline">
            <Map size={16} aria-hidden /> Mon parcours en géomatique <ArrowRight size={16} aria-hidden />
          </Link>
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-brand">
          <Building2 size={24} className="text-accent" aria-hidden /> Mes sociétés
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {COMPANIES.map((c) => (
            <a
              key={c.id}
              href={c.url}
              target="_blank"
              rel="noopener"
              className="group flex flex-col rounded-xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="flex items-start justify-between gap-4">
                <span className="flex items-center gap-3">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-lg font-bold text-accent">
                    {c.name.slice(0, 1)}
                  </span>
                  <span>
                    <span className="block text-lg font-semibold text-brand group-hover:text-brand-light">{c.legalName}</span>
                    <span className="block text-sm text-muted">{c.tagline}</span>
                  </span>
                </span>
                <ArrowRight size={18} className="mt-1 shrink-0 text-brand-light transition group-hover:translate-x-1" aria-hidden />
              </span>
              <span className="mt-4 text-sm leading-relaxed text-foreground/85">{c.description}</span>
              <span className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-brand">
                <span className="inline-flex items-center gap-1 rounded-full bg-brand/5 px-2.5 py-1">
                  <Award size={12} aria-hidden /> {c.role}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-brand/5 px-2.5 py-1">
                  <CalendarCheck size={12} aria-hidden /> Depuis {c.since}
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10" aria-label="Accès rapides">
        <div className="grid gap-4 sm:grid-cols-3">
          {SHORTCUTS.map(({ href, icon: Icon, title, text }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-4 rounded-xl bg-brand p-5 text-white shadow-sm transition hover:bg-brand-light"
            >
              <Icon size={30} className="shrink-0 text-accent" aria-hidden />
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="block text-sm text-white/75">{text}</span>
              </span>
              <ArrowRight size={18} className="ml-auto shrink-0 transition group-hover:translate-x-1" aria-hidden />
            </Link>
          ))}
        </div>
      </section>

      {news.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-brand">
              <Newspaper size={24} className="text-accent" aria-hidden /> Actualités de GEOMAZONE
            </h2>
            <Link href="/actualites" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-light hover:underline">
              Toutes les actualités <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((n) => (
              <NewsCard key={n.url} item={n} />
            ))}
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-brand">
              <BookOpen size={24} className="text-accent" aria-hidden /> Derniers articles
            </h2>
            <Link href="/articles" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-light hover:underline">
              Tous les articles <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

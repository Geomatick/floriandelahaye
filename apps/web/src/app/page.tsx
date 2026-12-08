import { ArrowRight, Database, Map, Plane, Satellite } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { getArticles } from "@/lib/api";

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
];

const FIGURES = [
  { value: "17 ans", label: "d'expérience en géomatique" },
  { value: "2017", label: "consultant indépendant" },
  { value: "2021", label: "création de GEOMAZONE" },
  { value: "4 pays", label: "d'Afrique de l'Ouest accompagnés" },
];

export default async function HomePage() {
  const articles = await getArticles(3);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <Image src="/images/hero.webp" alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand/95 via-brand/80 to-brand/30" />
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 sm:py-28 md:flex-row md:items-center">
          <Image
            src="/images/portrait.webp"
            alt="Portrait de Florian DELAHAYE"
            width={180}
            height={180}
            className="size-36 rounded-full border-4 border-white/80 object-cover shadow-xl sm:size-44"
          />
          <div className="max-w-2xl text-white">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Site personnel</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Florian DELAHAYE</h1>
            <p className="mt-3 text-xl text-white/90">Docteur en géographie · Expert SIG, télédétection et imagerie aérienne</p>
            <p className="mt-6 leading-relaxed text-white/85">
              Bienvenue sur mon site personnel. Spécialiste des systèmes d&apos;information géographique (SIG) et de la
              télédétection, je suis consultant en géomatique depuis 2017 et président de la{" "}
              <a href="https://geomazone.com" className="font-semibold text-accent hover:underline" target="_blank" rel="noopener">
                SAS GEOMAZONE
              </a>{" "}
              fondée en 2021. J&apos;ai également été consultant de la Banque mondiale de 2020 à 2026.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/curriculum-vitae"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-brand shadow hover:brightness-105"
              >
                Voir mon CV <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-3 font-semibold text-white hover:bg-white/10"
              >
                Me contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {FIGURES.map((f) => (
            <div key={f.label} className="rounded-xl border border-black/5 bg-white p-5 text-center shadow-sm">
              <dt className="sr-only">{f.label}</dt>
              <dd className="text-3xl font-bold text-brand">{f.value}</dd>
              <dd className="mt-1 text-sm text-muted">{f.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-6">
        <h2 className="text-2xl font-bold text-brand">Domaines d&apos;expertise</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTISES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
              <Icon className="text-brand-light" size={28} aria-hidden />
              <h3 className="mt-4 font-semibold text-brand">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6">
          <Link href="/geomatique" className="inline-flex items-center gap-1 font-semibold text-brand-light hover:underline">
            Mon parcours en géomatique <ArrowRight size={16} />
          </Link>
        </p>
      </section>

      {articles.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-14">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold text-brand">Derniers articles</h2>
            <Link href="/articles" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-light hover:underline">
              Tous les articles <ArrowRight size={16} />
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

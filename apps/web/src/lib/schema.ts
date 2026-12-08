/**
 * Données structurées (JSON-LD), même principe que noteurba.fr :
 *  1. un identifiant stable par entité (@id), réutilisé partout plutôt que redécrit ;
 *  2. rien qui ne soit visible sur le site (CV, pages, liens).
 */
import type { ArticleSummary, Publication } from "@floriandelahaye/shared";
import { COMPANIES, GEOMATICK_URL, LINKEDIN_URL, PORTRAIT, SITE_NAME, SITE_URL } from "./site";

export const url = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const companyId = (id: string) => `${SITE_URL}/#${id}`;

/** Graphe rendu sur toutes les pages par le layout : la personne, sa société, le site. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: SITE_NAME,
        givenName: "Florian",
        familyName: "DELAHAYE",
        url: SITE_URL,
        image: url(PORTRAIT),
        jobTitle: "Docteur en géographie, expert SIG, télédétection et imagerie aérienne",
        description:
          "Consultant en géomatique depuis 2017, président des SAS GEOMAZONE et KERZATA, spécialiste des systèmes d'information géographique (SIG), de la télédétection et de l'imagerie drone.",
        email: "mailto:contact@geomazone.com",
        address: { "@type": "PostalAddress", addressRegion: "Morbihan, Bretagne", addressCountry: "FR" },
        worksFor: COMPANIES.map((c) => ({ "@id": companyId(c.id) })),
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "Doctorat de géographie (télédétection et SIG)",
            recognizedBy: { "@type": "CollegeOrUniversity", name: "Université Rennes 2" },
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "certificate",
            name: "Certificat de télépilote de drone",
            recognizedBy: { "@type": "GovernmentOrganization", name: "Direction générale de l'aviation civile" },
          },
        ],
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Université Rennes 2" },
          { "@type": "ResearchOrganization", name: "Instituto Nacional de Pesquisas Espaciais (INPE)" },
        ],
        knowsAbout: [
          "Géomatique",
          "Systèmes d'information géographique",
          "Télédétection",
          "Imagerie drone",
          "Photogrammétrie",
          "PostgreSQL",
          "PostGIS",
          "QGIS",
          "GeoServer",
          "Infrastructure de données géographiques",
          "Cartographie",
          "WebSIG",
          "SaaS",
        ],
        knowsLanguage: ["fr", "en", "pt", "es"],
        sameAs: [LINKEDIN_URL, GEOMATICK_URL],
      },
      ...COMPANIES.map((c) => ({
        "@type": "Organization",
        "@id": companyId(c.id),
        name: c.name,
        legalName: c.legalName,
        url: c.url,
        logo: url(c.logo),
        description: c.description,
        foundingDate: c.since,
        founder: { "@id": PERSON_ID },
        address: { "@type": "PostalAddress", addressLocality: "Erdeven", postalCode: "56410", addressCountry: "FR" },
      })),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "fr-FR",
        publisher: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
      },
    ],
  };
}

/** Fil d'Ariane : Accueil › page (› sous-page). */
export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Accueil", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: url(it.path),
    })),
  };
}

export function profilePage() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url("/curriculum-vitae")}#page`,
    url: url("/curriculum-vitae"),
    name: `Curriculum Vitae - ${SITE_NAME}`,
    inLanguage: "fr-FR",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };
}

export function blogPosting(a: ArticleSummary & { updatedAt?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.excerpt ?? undefined,
    image: a.coverImage ?? undefined,
    datePublished: a.publishedAt,
    dateModified: a.updatedAt ?? a.publishedAt,
    inLanguage: "fr-FR",
    keywords: a.tags.length ? a.tags.join(", ") : undefined,
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    url: url(`/articles/${a.slug}`),
    // L'original sur geomatick.com reste la version de référence (canonical).
    mainEntityOfPage: a.sourceUrl ?? url(`/articles/${a.slug}`),
  };
}

export function blogListing(articles: ArticleSummary[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url("/articles")}#blog`,
    url: url("/articles"),
    name: `Articles de géomatique - ${SITE_NAME}`,
    inLanguage: "fr-FR",
    author: { "@id": PERSON_ID },
    blogPost: articles.map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      url: url(`/articles/${a.slug}`),
      datePublished: a.publishedAt,
      author: { "@id": PERSON_ID },
    })),
  };
}

export function publicationsCollection(publications: Publication[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: url("/publications-scientifiques"),
    name: `Publications scientifiques - ${SITE_NAME}`,
    inLanguage: "fr-FR",
    about: { "@id": PERSON_ID },
    hasPart: publications.map((p) => ({
      "@type": p.category === "BOOK_CHAPTER" ? "Chapter" : p.category === "REPORT" ? "Report" : "ScholarlyArticle",
      name: p.title,
      author: p.authors,
      datePublished: String(p.year),
      isPartOf: p.venue ?? undefined,
      url: p.url ?? undefined,
      ...(p.authors.includes("Delahaye F.") ? { creator: { "@id": PERSON_ID } } : {}),
    })),
  };
}

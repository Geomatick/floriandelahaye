import { PUBLICATION_CATEGORIES, type PublicationCategory } from "@floriandelahaye/shared";
import {
  BookMarked,
  BookOpen,
  CalendarDays,
  ExternalLink,
  FileText,
  Globe2,
  GraduationCap,
  Mic,
  Newspaper,
  Users,
  type LucideIcon,
} from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { getPublications } from "@/lib/api";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumb, publicationsCollection } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Publications scientifiques",
  description:
    "Publications de Florian DELAHAYE : estimation des précipitations par satellite en Amazonie brésilienne, climatologie, télédétection (2009-2015).",
  path: "/publications-scientifiques",
});

const CATEGORY_ICONS: Record<PublicationCategory, LucideIcon> = {
  JOURNAL: Newspaper,
  INTERNATIONAL_CONFERENCE: Globe2,
  NATIONAL_CONFERENCE: Mic,
  BOOK_CHAPTER: BookOpen,
  REPORT: FileText,
};

/** Met en évidence « Delahaye F. » dans la liste des auteurs. */
function Authors({ value }: { value: string }) {
  const parts = value.split(/(Delahaye F\.)/);
  return <>{parts.map((p, i) => (p === "Delahaye F." ? <strong key={i}>{p}</strong> : p))}</>;
}

export default async function PublicationsPage() {
  const publications = await getPublications();
  const categories = Object.keys(PUBLICATION_CATEGORIES) as PublicationCategory[];

  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Publications scientifiques", path: "/publications-scientifiques" }])} />
      <JsonLd data={publicationsCollection(publications)} />
      <PageHeader
        icon={GraduationCap}
        eyebrow="Recherche"
        title="Publications scientifiques"
        intro="Travaux menés au laboratoire LETG-Rennes-COSTEL (CNRS) et à l'INPE (Brésil) sur l'estimation des précipitations par satellite et les dynamiques environnementales en Amazonie brésilienne."
      />
      <div className="mx-auto max-w-4xl px-5 py-12">
        <nav aria-label="Catégories" className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat];
            const count = publications.filter((p) => p.category === cat).length;
            if (!count) return null;
            return (
              <a
                key={cat}
                href={`#${cat.toLowerCase()}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-brand/15 bg-white px-3 py-1.5 text-xs font-medium text-brand hover:border-brand-light hover:text-brand-light"
              >
                <Icon size={14} aria-hidden /> {PUBLICATION_CATEGORIES[cat].split(" (")[0]} ({count})
              </a>
            );
          })}
        </nav>

        {categories.map((cat) => {
          const items = publications.filter((p) => p.category === cat);
          if (items.length === 0) return null;
          const Icon = CATEGORY_ICONS[cat];
          return (
            <section key={cat} id={cat.toLowerCase()} className="mb-12 scroll-mt-24">
              <h2 className="flex items-center gap-2 border-b border-brand/10 pb-2 text-xl font-bold text-brand">
                <Icon size={22} className="shrink-0 text-accent" aria-hidden /> {PUBLICATION_CATEGORIES[cat]}
              </h2>
              <ol className="mt-5 space-y-4">
                {items.map((p) => (
                  <li key={p.id} className="flex gap-4 rounded-lg border border-black/5 bg-white p-4 text-sm leading-relaxed shadow-sm">
                    <BookMarked size={18} className="mt-0.5 shrink-0 text-brand-light" aria-hidden />
                    <div>
                      <p className="flex flex-wrap items-center gap-x-3 text-foreground/80">
                        <span className="inline-flex items-center gap-1">
                          <Users size={13} className="shrink-0 text-muted" aria-hidden /> <Authors value={p.authors} />
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-brand-light">
                          <CalendarDays size={13} aria-hidden /> {p.year}
                        </span>
                      </p>
                      <p className="mt-1 font-semibold text-foreground">
                        {p.url ? (
                          <a href={p.url} target="_blank" rel="noopener" className="text-brand hover:text-brand-light hover:underline">
                            {p.title} <ExternalLink size={13} className="inline align-baseline" aria-label="(lien externe)" />
                          </a>
                        ) : (
                          p.title
                        )}
                      </p>
                      {p.venue && <p className="mt-1 italic text-muted">{p.venue}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </>
  );
}

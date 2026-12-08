import { PUBLICATION_CATEGORIES, type PublicationCategory } from "@floriandelahaye/shared";
import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { getPublications } from "@/lib/api";

export const metadata: Metadata = {
  title: "Publications scientifiques",
  description:
    "Publications scientifiques de Florian DELAHAYE : précipitations par satellite en Amazonie brésilienne, climatologie, télédétection.",
  alternates: { canonical: "/publications-scientifiques" },
};

/** Met en évidence « Delahaye F. » dans la liste des auteurs. */
function Authors({ value }: { value: string }) {
  const parts = value.split(/(Delahaye F\.)/);
  return (
    <>
      {parts.map((p, i) => (p === "Delahaye F." ? <strong key={i}>{p}</strong> : p))}
    </>
  );
}

export default async function PublicationsPage() {
  const publications = await getPublications();
  const categories = Object.keys(PUBLICATION_CATEGORIES) as PublicationCategory[];

  return (
    <>
      <PageHeader
        eyebrow="Recherche"
        title="Publications scientifiques"
        intro="Travaux menés au laboratoire LETG-Rennes-COSTEL (CNRS) et à l'INPE (Brésil) sur l'estimation des précipitations par satellite et les dynamiques environnementales en Amazonie brésilienne."
      />
      <div className="mx-auto max-w-4xl px-5 py-12">
        {categories.map((cat) => {
          const items = publications.filter((p) => p.category === cat);
          if (items.length === 0) return null;
          return (
            <section key={cat} className="mb-12">
              <h2 className="border-b border-brand/10 pb-2 text-xl font-bold text-brand">{PUBLICATION_CATEGORIES[cat]}</h2>
              <ol className="mt-5 space-y-4">
                {items.map((p) => (
                  <li key={p.id} className="rounded-lg border border-black/5 bg-white p-4 text-sm leading-relaxed shadow-sm">
                    <p className="text-foreground/80">
                      <Authors value={p.authors} />, {p.year}
                    </p>
                    <p className="mt-1 font-semibold text-foreground">
                      {p.url ? (
                        <a href={p.url} target="_blank" rel="noopener" className="inline text-brand hover:text-brand-light hover:underline">
                          {p.title} <ExternalLink size={13} className="inline align-baseline" aria-label="(lien externe)" />
                        </a>
                      ) : (
                        p.title
                      )}
                    </p>
                    {p.venue && <p className="mt-1 italic text-muted">{p.venue}</p>}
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

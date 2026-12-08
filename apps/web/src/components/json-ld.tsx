/** Balise JSON-LD rendue côté serveur ; `<` échappé pour qu'une chaîne ne ferme pas le script. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

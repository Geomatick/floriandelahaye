import { getArticles, getCv } from "@/lib/api";
import { SITE_URL } from "@/lib/site";

/**
 * llms.txt : résumé du site pour les moteurs de recherche assistés et les
 * assistants conversationnels (https://llmstxt.org). Généré depuis la base pour
 * rester à jour avec le CV et les articles.
 */
export async function GET() {
  const [cv, articles] = await Promise.all([getCv(), getArticles(100)]);
  const { profile } = cv;
  const lines = [
    `# ${profile.fullName}`,
    "",
    `> ${profile.headline}. ${profile.summary}`,
    "",
    "## Pages",
    "",
    `- [Accueil](${SITE_URL}/) : présentation et domaines d'expertise`,
    `- [Géomatique](${SITE_URL}/geomatique) : parcours, de la thèse à GEOMAZONE`,
    `- [Curriculum Vitae](${SITE_URL}/curriculum-vitae) : expériences (${cv.experiences.length}), formation, compétences, langues`,
    `- [Publications scientifiques](${SITE_URL}/publications-scientifiques) : articles, colloques, thèse (2009-2015)`,
    `- [Articles](${SITE_URL}/articles) : tutoriels SIG et retours d'expérience (originaux sur geomatick.com)`,
    `- [Contact](${SITE_URL}/contact)`,
    "",
    "## Expérience récente",
    "",
    ...cv.experiences
      .slice(0, 8)
      .map((e) => `- ${e.period} — ${e.role}, ${e.organization}${e.location ? ` (${e.location})` : ""}`),
    "",
    "## Articles",
    "",
    ...articles.map(
      (a) => `- [${a.title}](${a.sourceUrl ?? `${SITE_URL}/articles/${a.slug}`}) (${a.publishedAt.slice(0, 10)})${a.excerpt ? ` : ${a.excerpt}` : ""}`,
    ),
    "",
    "## Liens",
    "",
    ...[profile.companyUrl && `- Société : ${profile.companyName} — ${profile.companyUrl}`, profile.blogUrl && `- Blog : ${profile.blogUrl}`, profile.linkedinUrl && `- LinkedIn : ${profile.linkedinUrl}`, `- Contact : ${profile.email}`].filter(Boolean),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}

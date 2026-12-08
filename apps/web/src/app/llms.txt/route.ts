import { getArticles, getCv, getNews } from "@/lib/api";
import { COMPANIES, SITE_URL } from "@/lib/site";

/**
 * llms.txt : résumé du site pour les moteurs de recherche assistés et les
 * assistants conversationnels (https://llmstxt.org). Généré depuis la base pour
 * rester à jour avec le CV et les articles.
 */
export async function GET() {
  const [cv, articles, news] = await Promise.all([getCv(), getArticles(100), getNews(10)]);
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
    `- [Articles](${SITE_URL}/articles) : extraits de tutoriels SIG, articles complets sur geomatick.com`,
    `- [Actualités](${SITE_URL}/actualites) : actualités de GEOMAZONE`,
    `- [Contact](${SITE_URL}/contact)`,
    "",
    "## Sociétés",
    "",
    ...COMPANIES.map((c) => `- [${c.legalName}](${c.url}) (depuis ${c.since}, ${c.role.toLowerCase()}) : ${c.description}`),
    "",
    "## Expérience récente",
    "",
    ...cv.experiences
      .slice(0, 8)
      .map((e) => `- ${e.period} - ${e.role}, ${e.organization}${e.location ? ` (${e.location})` : ""}`),
    "",
    "## Articles",
    "",
    ...articles.map(
      (a) => `- [${a.title}](${a.sourceUrl ?? `${SITE_URL}/articles/${a.slug}`}) (${a.publishedAt.slice(0, 10)})${a.excerpt ? ` : ${a.excerpt}` : ""}`,
    ),
    "",
    ...(news.length
      ? ["## Actualités de GEOMAZONE", "", ...news.map((n) => `- [${n.title}](${n.url})${n.publishedAt ? ` (${n.publishedAt.slice(0, 10)})` : ""}`), ""]
      : []),
    "## Liens",
    "",
    ...[profile.blogUrl && `- Blog : ${profile.blogUrl}`, profile.linkedinUrl && `- LinkedIn : ${profile.linkedinUrl}`, `- Contact : ${profile.email}`].filter(Boolean),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}

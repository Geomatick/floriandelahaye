import "server-only";
import type { Article, ArticleSummary, Cv, NewsItem, Publication } from "@floriandelahaye/shared";
import { connection } from "next/server";

/**
 * Appels à l'API depuis les composants serveur. Le front et l'API tournent sur la
 * même machine (réseau hôte Docker) : l'appel reste local, sans passer par Apache.
 */
const API_BASE =
  process.env.API_INTERNAL_URL ?? `http://127.0.0.1:${process.env.API_PORT ?? 3061}/${process.env.API_PREFIX ?? "api"}`;

export class NotFoundError extends Error {}

async function get<T>(path: string): Promise<T> {
  // Rendu à la demande : le contenu vient de la base, pas du build.
  await connection();
  const res = await fetch(`${API_BASE}${path}`, { cache: "no-store" });
  if (res.status === 404) throw new NotFoundError(path);
  if (!res.ok) throw new Error(`API ${path} : HTTP ${res.status}`);
  return (await res.json()) as T;
}

export const getArticles = (limit = 50) => get<ArticleSummary[]>(`/articles?limit=${limit}`);
export const getArticle = (slug: string) => get<Article>(`/articles/${encodeURIComponent(slug)}`);
export const getCv = () => get<Cv>("/cv");
export const getPublications = () => get<Publication[]>("/publications");
/** Actualités GEOMAZONE ; liste vide si l'API ou le flux est indisponible (bloc non essentiel). */
export const getNews = (limit = 20) => get<NewsItem[]>(`/news?limit=${limit}`).catch(() => [] as NewsItem[]);

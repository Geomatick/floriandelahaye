import type { NewsItem } from '@floriandelahaye/shared';
import { XMLParser } from 'fast-xml-parser';

const parser = new XMLParser({ ignoreAttributes: true, processEntities: true, htmlEntities: true, trimValues: true });

const text = (v: unknown): string | null => {
  if (v == null) return null;
  if (typeof v === 'object') return text((v as Record<string, unknown>)['#text']);
  const s = String(v)
    .replace(/<[^>]+>/g, ' ')
    .replace(/—/g, '-') // quadratin
    .replace(/\s+/g, ' ')
    .trim();
  return s || null;
};

const isoDate = (v: unknown): string | null => {
  const s = text(v);
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
};

/** Lit un flux RSS 2.0 (ou Atom simple) et renvoie ses éléments, du plus récent au plus ancien. */
export function parseFeed(xml: string, source: string): NewsItem[] {
  const doc = parser.parse(xml) as Record<string, any>;
  const rssItems = doc.rss?.channel?.item;
  const atomEntries = doc.feed?.entry;
  const raw: any[] = [rssItems ?? atomEntries ?? []].flat();

  return raw
    .map((it) => {
      const link = typeof it.link === 'string' ? it.link : (it.link?.href ?? it.guid ?? it.id);
      return {
        title: text(it.title) ?? '',
        url: text(link) ?? '',
        summary: text(it.description ?? it.summary),
        publishedAt: isoDate(it.pubDate ?? it.published ?? it.updated),
        source,
      };
    })
    .filter((it) => it.title && /^https?:\/\//.test(it.url))
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));
}

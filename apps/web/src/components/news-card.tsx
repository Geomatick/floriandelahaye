import type { NewsItem } from "@floriandelahaye/shared";
import { ArrowUpRight, Building2, CalendarDays } from "lucide-react";
import { formatDate } from "@/lib/format";

export function NewsCard({ item, headingLevel = "h3" }: { item: NewsItem; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-wide text-muted">
        <span className="inline-flex items-center gap-1 text-brand-light">
          <Building2 size={13} aria-hidden /> {item.source}
        </span>
        {item.publishedAt && (
          <span className="inline-flex items-center gap-1">
            <CalendarDays size={13} aria-hidden />
            <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
          </span>
        )}
      </p>
      <Heading className="mt-2 font-semibold leading-snug text-brand group-hover:text-brand-light">
        {/* Lien étendu à toute la carte. */}
        <a href={item.url} target="_blank" rel="noopener" className="after:absolute after:inset-0">
          {item.title}
        </a>
      </Heading>
      {item.summary && <p className="mt-2 line-clamp-3 text-sm text-muted">{item.summary}</p>}
      <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-light">
        Lire sur geomazone.com <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </span>
    </article>
  );
}

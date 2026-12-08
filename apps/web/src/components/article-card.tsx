import type { ArticleSummary } from "@floriandelahaye/shared";
import { ArrowRight, CalendarDays, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";

export function ArticleCard({ article, headingLevel = "h3" }: { article: ArticleSummary; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/articles/${article.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[1200/630] bg-brand/10">
          {article.coverImage && (
            <Image
              src={article.coverImage}
              alt=""
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          )}
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted">
            <CalendarDays size={14} aria-hidden />
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </p>
          <Heading className="mt-2 text-lg font-semibold leading-snug text-brand group-hover:text-brand-light">{article.title}</Heading>
          {article.excerpt && <p className="mt-2 line-clamp-3 text-sm text-muted">{article.excerpt}</p>}
          <div className="mt-auto flex items-center justify-between gap-3 pt-4">
            {article.tags[0] ? (
              <span className="inline-flex items-center gap-1 truncate text-xs text-brand-light">
                <Tag size={13} aria-hidden /> {article.tags.slice(0, 2).join(" · ")}
              </span>
            ) : (
              <span />
            )}
            <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-light">
              Lire <ArrowRight size={15} className="transition group-hover:translate-x-0.5" aria-hidden />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

import type { ArticleSummary } from "@floriandelahaye/shared";
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";

export function ArticleCard({ article }: { article: ArticleSummary }) {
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
          <time dateTime={article.publishedAt} className="text-xs font-medium uppercase tracking-wide text-muted">
            {formatDate(article.publishedAt)}
          </time>
          <h3 className="mt-2 text-lg font-semibold leading-snug text-brand group-hover:text-brand-light">
            {article.title}
          </h3>
          {article.excerpt && <p className="mt-2 line-clamp-3 text-sm text-muted">{article.excerpt}</p>}
        </div>
      </Link>
    </article>
  );
}

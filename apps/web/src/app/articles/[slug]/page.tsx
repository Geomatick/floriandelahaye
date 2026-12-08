import { ArrowLeft, BookOpen, CalendarDays, Clock, ExternalLink, Tag, UserRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { getArticle, NotFoundError } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { blogPosting, breadcrumb } from "@/lib/schema";
import { PORTRAIT, SITE_NAME } from "@/lib/site";

async function load(slug: string) {
  try {
    return await getArticle(slug);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }
}

export async function generateMetadata({ params }: PageProps<"/articles/[slug]">): Promise<Metadata> {
  const article = await load((await params).slug);
  return {
    title: article.title,
    description: article.excerpt ?? undefined,
    // L'original reste sur geomatick.com : on le désigne comme version canonique (pas de contenu dupliqué).
    alternates: { canonical: article.sourceUrl ?? `/articles/${article.slug}` },
    openGraph: {
      type: "article",
      locale: "fr_FR",
      siteName: SITE_NAME,
      url: `/articles/${article.slug}`,
      authors: [SITE_NAME],
      tags: article.tags,
      title: article.title,
      description: article.excerpt ?? undefined,
      publishedTime: article.publishedAt,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
    twitter: { card: "summary_large_image", images: article.coverImage ? [article.coverImage] : undefined },
  };
}

export default async function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  const article = await load((await params).slug);
  const words = article.contentHtml.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));

  return (
    <article className="mx-auto max-w-3xl px-5 py-10">
      <JsonLd data={blogPosting(article)} />
      <JsonLd
        data={breadcrumb([
          { name: "Articles", path: "/articles" },
          { name: article.title, path: `/articles/${article.slug}` },
        ])}
      />
      <Link href="/articles" className="inline-flex items-center gap-1 text-sm font-medium text-brand-light hover:underline">
        <ArrowLeft size={16} /> Tous les articles
      </Link>

      <header className="mt-6">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={15} aria-hidden />
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={15} aria-hidden /> {minutes} min de lecture
          </span>
          <span className="inline-flex items-center gap-1.5">
            <UserRound size={15} aria-hidden /> {SITE_NAME}
          </span>
        </p>
        <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-brand sm:text-4xl">{article.title}</h1>
        {article.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Mots-clés">
            {article.tags.map((t) => (
              <li key={t} className="inline-flex items-center gap-1 rounded-full bg-brand/5 px-3 py-1 text-xs font-medium text-brand">
                <Tag size={12} aria-hidden /> {t}
              </li>
            ))}
          </ul>
        )}
      </header>

      {article.coverImage && (
        <div className="relative mt-8 aspect-[1200/630] overflow-hidden rounded-xl bg-brand/10">
          <Image src={article.coverImage} alt="" fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
        </div>
      )}

      {/* Contenu HTML assaini à l'import (balises et attributs en liste blanche). */}
      <div
        className="article-content prose prose-slate mt-10 max-w-none prose-headings:scroll-mt-24 prose-headings:text-brand prose-a:text-brand-light prose-img:rounded-lg"
        dangerouslySetInnerHTML={{ __html: article.contentHtml }}
      />

      <aside className="mt-12 flex items-center gap-4 rounded-xl border border-black/5 bg-white p-5 shadow-sm">
        <Image src={PORTRAIT} alt="" width={64} height={64} className="size-16 shrink-0 rounded-full object-cover" />
        <div className="text-sm">
          <p className="font-semibold text-brand">{SITE_NAME}</p>
          <p className="text-muted">Docteur en géographie, consultant en géomatique et fondateur du blog Geomatick.</p>
          <Link href="/curriculum-vitae" className="mt-1 inline-flex items-center gap-1 font-medium text-brand-light hover:underline">
            <UserRound size={14} aria-hidden /> Voir le CV
          </Link>
        </div>
      </aside>

      {article.sourceUrl && (
        <p className="mt-4 flex flex-wrap items-center gap-1 rounded-lg border border-black/5 bg-white p-4 text-sm text-muted">
          <BookOpen size={16} className="text-accent" aria-hidden /> Article publié à l&apos;origine sur le blog Geomatick :{" "}
          <a href={article.sourceUrl} className="inline-flex items-center gap-1 font-medium text-brand-light hover:underline" target="_blank" rel="noopener">
            lire et commenter l&apos;original <ExternalLink size={14} />
          </a>
        </p>
      )}
    </article>
  );
}

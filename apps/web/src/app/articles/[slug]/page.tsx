import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, NotFoundError } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { SITE_NAME } from "@/lib/site";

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
      title: article.title,
      description: article.excerpt ?? undefined,
      publishedTime: article.publishedAt,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  const article = await load((await params).slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: article.coverImage,
    datePublished: article.publishedAt,
    author: { "@type": "Person", name: SITE_NAME, url: "/" },
    mainEntityOfPage: article.sourceUrl,
  };

  return (
    <article className="mx-auto max-w-3xl px-5 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Link href="/articles" className="inline-flex items-center gap-1 text-sm font-medium text-brand-light hover:underline">
        <ArrowLeft size={16} /> Tous les articles
      </Link>

      <header className="mt-6">
        <time dateTime={article.publishedAt} className="text-sm font-medium uppercase tracking-wide text-muted">
          {formatDate(article.publishedAt)}
        </time>
        <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-brand sm:text-4xl">{article.title}</h1>
        {article.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Mots-clés">
            {article.tags.map((t) => (
              <li key={t} className="rounded-full bg-brand/5 px-3 py-1 text-xs font-medium text-brand">
                {t}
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

      {article.sourceUrl && (
        <p className="mt-12 rounded-lg border border-black/5 bg-white p-4 text-sm text-muted">
          Article publié à l&apos;origine sur le blog Geomatick :{" "}
          <a href={article.sourceUrl} className="inline-flex items-center gap-1 font-medium text-brand-light hover:underline" target="_blank" rel="noopener">
            lire et commenter l&apos;original <ExternalLink size={14} />
          </a>
        </p>
      )}
    </article>
  );
}

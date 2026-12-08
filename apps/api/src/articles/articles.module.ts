import { Controller, Get, Injectable, Module, NotFoundException, Param, Query } from '@nestjs/common';
import { articleListQuerySchema, type Article, type ArticleListQuery, type ArticleSummary } from '@floriandelahaye/shared';
import { ZodPipe } from '../common/zod.pipe.js';
import { PrismaService } from '../prisma/prisma.service.js';

const summarySelect = {
  slug: true,
  title: true,
  excerpt: true,
  coverImage: true,
  publishedAt: true,
  tags: true,
  sourceUrl: true,
} as const;

@Injectable()
export class ArticlesService {
  constructor(private readonly prisma: PrismaService) {}

  async list({ limit }: ArticleListQuery): Promise<ArticleSummary[]> {
    const rows = await this.prisma.article.findMany({
      where: { published: true },
      orderBy: { publishedAt: 'desc' },
      take: limit,
      select: summarySelect,
    });
    return rows.map((r) => ({ ...r, publishedAt: r.publishedAt.toISOString() }));
  }

  async bySlug(slug: string): Promise<Article> {
    const row = await this.prisma.article.findFirst({
      where: { slug, published: true },
      select: { ...summarySelect, contentHtml: true, updatedAt: true },
    });
    if (!row) throw new NotFoundException('Article introuvable.');
    return { ...row, publishedAt: row.publishedAt.toISOString(), updatedAt: row.updatedAt.toISOString() };
  }
}

@Controller('articles')
class ArticlesController {
  constructor(private readonly articles: ArticlesService) {}

  @Get()
  list(@Query(new ZodPipe(articleListQuerySchema)) query: ArticleListQuery) {
    return this.articles.list(query);
  }

  @Get(':slug')
  get(@Param('slug') slug: string) {
    return this.articles.bySlug(slug);
  }
}

@Module({ controllers: [ArticlesController], providers: [ArticlesService] })
export class ArticlesModule {}

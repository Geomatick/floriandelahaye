import { Controller, Get, Injectable, Logger, Module, Query } from '@nestjs/common';
import { newsQuerySchema, type NewsItem, type NewsQuery } from '@floriandelahaye/shared';
import { ZodPipe } from '../common/zod.pipe.js';
import { AppConfig } from '../config/app-config.service.js';
import { parseFeed } from './feed.js';

const TTL_MS = 30 * 60_000;

/**
 * Actualités de GEOMAZONE, lues dans le flux RSS de geomazone.com.
 * Mises en cache 30 min ; si le site ne répond pas, la dernière version
 * obtenue reste servie (ou une liste vide au premier appel).
 */
@Injectable()
export class NewsService {
  private readonly logger = new Logger(NewsService.name);
  private cache: { at: number; items: NewsItem[] } | null = null;
  private pending: Promise<NewsItem[]> | null = null;

  constructor(private readonly config: AppConfig) {}

  async list({ limit }: NewsQuery): Promise<NewsItem[]> {
    const items = this.cache && Date.now() - this.cache.at < TTL_MS ? this.cache.items : await this.refresh();
    return items.slice(0, limit);
  }

  private refresh(): Promise<NewsItem[]> {
    this.pending ??= this.fetchFeed()
      .then((items) => {
        this.cache = { at: Date.now(), items };
        return items;
      })
      .catch((err: Error) => {
        this.logger.warn(`Flux d'actualités indisponible : ${err.message}`);
        // On garde l'ancienne version, et on ne réessaie pas avant 5 min.
        this.cache = { at: Date.now() - TTL_MS + 5 * 60_000, items: this.cache?.items ?? [] };
        return this.cache.items;
      })
      .finally(() => {
        this.pending = null;
      });
    return this.pending;
  }

  private async fetchFeed(): Promise<NewsItem[]> {
    const res = await fetch(this.config.get('NEWS_FEED_URL'), {
      headers: { 'User-Agent': 'floriandelahaye.com (lecteur RSS)', Accept: 'application/rss+xml, application/xml' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parseFeed(await res.text(), 'GEOMAZONE');
  }
}

@Controller('news')
class NewsController {
  constructor(private readonly news: NewsService) {}

  @Get()
  list(@Query(new ZodPipe(newsQuerySchema)) query: NewsQuery) {
    return this.news.list(query);
  }
}

@Module({ controllers: [NewsController], providers: [NewsService] })
export class NewsModule {}

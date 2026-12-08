import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { ArticlesModule } from './articles/articles.module.js';
import { ContactModule } from './contact/contact.module.js';
import { CvModule } from './cv/cv.module.js';
import { HealthModule } from './health/health.module.js';
import { NewsModule } from './news/news.module.js';
import { CoreModule } from './prisma/core.module.js';
import { PublicationsModule } from './publications/publications.module.js';

@Module({
  imports: [
    CoreModule,
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 300 }]),
    ArticlesModule,
    CvModule,
    PublicationsModule,
    ContactModule,
    NewsModule,
    HealthModule,
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}

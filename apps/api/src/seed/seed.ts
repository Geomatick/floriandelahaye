/**
 * Écrit le contenu du site en base : CV, publications (remplacés en entier) et
 * articles (mis à jour par slug, jamais supprimés). Idempotent : lancé à chaque
 * déploiement par deploy.sh (`node dist/seed/seed.js`) et en local par `npm run db:seed`.
 */
import { PrismaPg } from '@prisma/adapter-pg';
import { config } from 'dotenv';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { prismaSchemaOf } from '../config/env.js';
import { PrismaClient } from '../generated/prisma/client.js';
import { education, experiences, extras, languages, profile, publications, skills } from './cv-data.js';

interface ArticleSeed {
  slug: string;
  title: string;
  excerpt: string | null;
  coverImage: string | null;
  publishedAt: string;
  sourceUrl: string | null;
  tags: string[];
  contentHtml: string;
}

config({ path: resolve(import.meta.dirname, '../../../../.env'), quiet: true });

const url = process.env.DATABASE_URL?.replace(/^(["'])(.*)\1$/, '$2');
if (!url) throw new Error('DATABASE_URL manquant.');
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }, { schema: prismaSchemaOf(url) }) });

const withPosition = <T>(rows: T[]) => rows.map((row, position) => ({ ...row, position }));

async function main() {
  const articles = JSON.parse(
    readFileSync(resolve(import.meta.dirname, '../../prisma/data/articles.json'), 'utf8'),
  ) as ArticleSeed[];

  await prisma.$transaction([
    prisma.profile.upsert({ where: { id: 1 }, create: { id: 1, ...profile }, update: profile }),
    prisma.experience.deleteMany(),
    prisma.experience.createMany({ data: withPosition(experiences) }),
    prisma.education.deleteMany(),
    prisma.education.createMany({ data: withPosition(education) }),
    prisma.skillGroup.deleteMany(),
    prisma.skillGroup.createMany({ data: withPosition(skills) }),
    prisma.language.deleteMany(),
    prisma.language.createMany({ data: withPosition(languages) }),
    prisma.cvExtra.deleteMany(),
    prisma.cvExtra.createMany({ data: withPosition(extras) }),
    prisma.publication.deleteMany(),
    prisma.publication.createMany({ data: withPosition(publications) }),
    ...articles.map(({ slug, publishedAt, ...data }) =>
      prisma.article.upsert({
        where: { slug },
        create: { slug, publishedAt: new Date(publishedAt), ...data },
        update: { publishedAt: new Date(publishedAt), ...data },
      }),
    ),
  ]);

  console.log(
    `Seed terminé : CV (${experiences.length} expériences), ${publications.length} publications, ${articles.length} articles.`,
  );
}

try {
  await main();
} finally {
  await prisma.$disconnect();
}

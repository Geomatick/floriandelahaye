import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  SITE_URL: z.url().default('http://localhost:3060'),
  CONTACT_EMAIL: z.email().default('contact@geomazone.com'),

  DATABASE_URL: z.string().min(1),

  /** Adresse d'écoute : 127.0.0.1 (seul Apache atteint l'API) ; 0.0.0.0 pour un test en conteneur ponté. */
  BIND_HOST: z.string().default('127.0.0.1'),
  API_PORT: z.coerce.number().int().default(3061),
  API_PREFIX: z.string().default('api'),

  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().int().default(587),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  MAIL_FROM: z.string().default('no-reply@floriandelahaye.com'),

  /** Flux RSS des actualités de GEOMAZONE (page /actualites du site). */
  NEWS_FEED_URL: z.url().default('https://geomazone.com/feed'),
});

export type Env = z.infer<typeof envSchema>;

/** Retire les guillemets englobants et transforme les chaînes vides en « absent ». */
function normalize(raw: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(raw)
      .map(([k, v]) => [k, typeof v === 'string' ? v.replace(/^(["'])(.*)\1$/s, '$2') : v])
      .filter(([, v]) => v !== ''),
  );
}

export function validateEnv(raw: Record<string, unknown>): Env {
  const parsed = envSchema.safeParse(normalize(raw));
  if (!parsed.success) {
    const details = parsed.error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`).join('\n');
    throw new Error(`Configuration invalide :\n${details}`);
  }
  return parsed.data;
}

/** Schéma PostgreSQL des tables Prisma, lu dans `?schema=` de DATABASE_URL. */
export function prismaSchemaOf(databaseUrl: string): string {
  try {
    return new URL(databaseUrl).searchParams.get('schema') ?? 'public';
  } catch {
    // Ne jamais journaliser l'URL : elle contient le mot de passe de la base.
    throw new Error('DATABASE_URL invalide (attendu : postgresql://utilisateur:motdepasse@hôte:5432/base?schema=site).');
  }
}

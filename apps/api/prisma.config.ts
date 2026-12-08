import { config } from 'dotenv';
import { resolve } from 'node:path';
import { defineConfig } from 'prisma/config';

// Un seul .env, à la racine du monorepo. En conteneur, les variables viennent d'env_file.
config({ path: resolve(import.meta.dirname, '../../.env'), quiet: true });

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: {
    // Guillemets englobants retirés : `docker compose --env-file` peut les transmettre tels quels.
    url: process.env.DATABASE_URL?.replace(/^(["'])(.*)\1$/, '$2') ?? '',
  },
});

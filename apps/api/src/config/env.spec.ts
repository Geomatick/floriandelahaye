import { prismaSchemaOf, validateEnv } from './env.js';

describe('validateEnv', () => {
  it('retire les guillemets et ignore les valeurs vides', () => {
    const env = validateEnv({ DATABASE_URL: '"postgresql://u:p@h/db?schema=site"', SMTP_HOST: '', API_PORT: '3061' });
    expect(env.DATABASE_URL).toBe('postgresql://u:p@h/db?schema=site');
    expect(env.SMTP_HOST).toBeUndefined();
    expect(env.API_PORT).toBe(3061);
  });

  it('refuse une configuration sans base', () => {
    expect(() => validateEnv({})).toThrow(/DATABASE_URL/);
  });
});

describe('prismaSchemaOf', () => {
  it('lit le paramètre schema', () => {
    expect(prismaSchemaOf('postgresql://u:p@h:5432/db?schema=site')).toBe('site');
    expect(prismaSchemaOf('postgresql://u:p@h:5432/db')).toBe('public');
  });
});

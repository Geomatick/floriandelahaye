import { z } from 'zod';

// ─── Articles ────────────────────────────────────────────────────────────────

export const articleSummarySchema = z.object({
  slug: z.string(),
  title: z.string(),
  excerpt: z.string().nullable(),
  coverImage: z.string().nullable(),
  publishedAt: z.iso.datetime({ offset: true }),
  tags: z.array(z.string()),
  sourceUrl: z.string().nullable(),
});
export type ArticleSummary = z.infer<typeof articleSummarySchema>;

export const articleSchema = articleSummarySchema.extend({
  contentHtml: z.string(),
  updatedAt: z.iso.datetime({ offset: true }),
});
export type Article = z.infer<typeof articleSchema>;

export const articleListQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(50),
});
export type ArticleListQuery = z.infer<typeof articleListQuerySchema>;

// ─── CV ──────────────────────────────────────────────────────────────────────

export const profileSchema = z.object({
  fullName: z.string(),
  headline: z.string(),
  summary: z.string(),
  location: z.string().nullable(),
  email: z.string(),
  linkedinUrl: z.string().nullable(),
  companyName: z.string().nullable(),
  companyUrl: z.string().nullable(),
  blogUrl: z.string().nullable(),
  yearsOfExperience: z.number().int().nullable(),
});
export type Profile = z.infer<typeof profileSchema>;

export const experienceSchema = z.object({
  id: z.number().int(),
  period: z.string(),
  location: z.string().nullable(),
  organization: z.string(),
  role: z.string(),
  current: z.boolean(),
  summary: z.string().nullable(),
  highlights: z.array(z.string()),
});
export type Experience = z.infer<typeof experienceSchema>;

export const educationSchema = z.object({
  id: z.number().int(),
  period: z.string().nullable(),
  institution: z.string(),
  degree: z.string(),
  details: z.string().nullable(),
});
export type Education = z.infer<typeof educationSchema>;

export const skillGroupSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  items: z.array(z.string()),
});
export type SkillGroup = z.infer<typeof skillGroupSchema>;

export const languageSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  level: z.string(),
});
export type Language = z.infer<typeof languageSchema>;

export const cvSchema = z.object({
  profile: profileSchema,
  experiences: z.array(experienceSchema),
  education: z.array(educationSchema),
  skills: z.array(skillGroupSchema),
  languages: z.array(languageSchema),
  extras: z.array(z.object({ id: z.number().int(), title: z.string(), content: z.string() })),
});
export type Cv = z.infer<typeof cvSchema>;

// ─── Publications ────────────────────────────────────────────────────────────

export const PUBLICATION_CATEGORIES = {
  JOURNAL: 'Articles dans des revues scientifiques à comité de lecture',
  INTERNATIONAL_CONFERENCE: 'Communications dans des colloques internationaux à comité de lecture (avec actes)',
  NATIONAL_CONFERENCE: 'Communications dans des colloques nationaux à comité de lecture (avec actes)',
  BOOK_CHAPTER: "Chapitres d'ouvrages",
  REPORT: 'Rapports et études',
} as const;
export const publicationCategorySchema = z.enum(
  Object.keys(PUBLICATION_CATEGORIES) as [keyof typeof PUBLICATION_CATEGORIES, ...(keyof typeof PUBLICATION_CATEGORIES)[]],
);
export type PublicationCategory = z.infer<typeof publicationCategorySchema>;

export const publicationSchema = z.object({
  id: z.number().int(),
  category: publicationCategorySchema,
  year: z.number().int(),
  authors: z.string(),
  title: z.string(),
  venue: z.string().nullable(),
  url: z.string().nullable(),
});
export type Publication = z.infer<typeof publicationSchema>;

// ─── Contact ─────────────────────────────────────────────────────────────────

export const contactInputSchema = z.object({
  name: z.string().trim().min(2, 'Indiquez votre nom.').max(120),
  email: z.email('Adresse e-mail invalide.').max(200),
  subject: z.string().trim().min(3, 'Indiquez un objet.').max(200),
  message: z.string().trim().min(10, 'Votre message est trop court.').max(5000, 'Votre message est trop long (5000 caractères max).'),
  /** Champ piège invisible : rempli uniquement par les robots. */
  website: z.string().max(0).optional().or(z.literal('')),
});
export type ContactInput = z.infer<typeof contactInputSchema>;

export interface ApiErrorBody {
  statusCode: number;
  message: string | string[];
  errors?: { path: string; message: string }[];
}

// ─── Actualités (flux RSS externes : GEOMAZONE…) ───────────────────────────────

export const newsItemSchema = z.object({
  title: z.string(),
  url: z.string(),
  summary: z.string().nullable(),
  publishedAt: z.iso.datetime({ offset: true }).nullable(),
  source: z.string(),
});
export type NewsItem = z.infer<typeof newsItemSchema>;

export const newsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(20),
});
export type NewsQuery = z.infer<typeof newsQuerySchema>;

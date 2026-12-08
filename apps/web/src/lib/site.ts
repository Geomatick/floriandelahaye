export const SITE_NAME = "Florian DELAHAYE";
export const SITE_URL = (process.env.SITE_URL ?? "https://floriandelahaye.com").replace(/\/$/, "");

export const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/geomatique", label: "Géomatique" },
  { href: "/articles", label: "Articles" },
  { href: "/publications-scientifiques", label: "Publications" },
  { href: "/curriculum-vitae", label: "Curriculum Vitae" },
  { href: "/contact", label: "Contact" },
] as const;

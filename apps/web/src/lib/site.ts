import { BookOpen, FileText, GraduationCap, Home, Mail, Map, type LucideIcon } from "lucide-react";

export const SITE_NAME = "Florian DELAHAYE";
export const SITE_URL = (process.env.SITE_URL ?? "https://floriandelahaye.com").replace(/\/$/, "");

/** Photo de profil : remplacer ce fichier (carré, 600 × 600 px minimum) pour changer le portrait partout. */
export const PORTRAIT = "/images/portrait.webp";

export const LINKEDIN_URL = "https://www.linkedin.com/in/florian-delahaye-017514105/";
export const GEOMAZONE_URL = "https://geomazone.com";
export const GEOMATICK_URL = "https://www.geomatick.com";

export const NAV: readonly { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/geomatique", label: "Géomatique", icon: Map },
  { href: "/articles", label: "Articles", icon: BookOpen },
  { href: "/publications-scientifiques", label: "Publications", icon: GraduationCap },
  { href: "/curriculum-vitae", label: "Curriculum Vitae", icon: FileText },
  { href: "/contact", label: "Contact", icon: Mail },
];

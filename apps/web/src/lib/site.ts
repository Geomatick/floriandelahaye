import { BookOpen, FileText, GraduationCap, Home, Mail, Map, Newspaper, type LucideIcon } from "lucide-react";

export const SITE_NAME = "Florian DELAHAYE";
export const SITE_URL = (process.env.SITE_URL ?? "https://floriandelahaye.com").replace(/\/$/, "");

/** Photo de profil : remplacer ce fichier (carré, 600 × 600 px minimum) pour changer le portrait partout. */
export const PORTRAIT = "/images/florian-delahaye-2026.webp";

export const LINKEDIN_URL = "https://www.linkedin.com/in/florian-delahaye-017514105/";
export const GEOMAZONE_URL = "https://geomazone.com";
export const GEOMATICK_URL = "https://www.geomatick.com";
export const KERZATA_URL = "https://kerzata.com";
export const NOTEURBA_URL = "https://noteurba.fr";

/** Sociétés présidées (affichées sur l'accueil, le CV, le pied de page et dans les données structurées). */
export const COMPANIES = [
  {
    id: "geomazone",
    name: "GEOMAZONE",
    legalName: "SAS GEOMAZONE",
    url: GEOMAZONE_URL,
    logo: "/images/logos/geomazone.svg",
    since: "2021",
    role: "Président fondateur",
    tagline: "Ingénierie géomatique et IA géospatiale",
    description:
      "Infrastructures de données géographiques, traitement d'imagerie satellitaire, apprentissage automatique au service des territoires et formations SIG.",
  },
  {
    id: "kerzata",
    name: "KerZata",
    legalName: "SAS KERZATA",
    url: KERZATA_URL,
    logo: "/images/logos/kerzata.svg",
    since: "2026",
    role: "Président fondateur",
    tagline: "Éditeur de plateformes SaaS B2B",
    description:
      "Conception, édition et exploitation de plateformes SaaS B2B, dont NoteUrba : la note de renseignements d'urbanisme de toute parcelle en France.",
  },
] as const;

export const NAV: readonly { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/geomatique", label: "Géomatique", icon: Map },
  { href: "/articles", label: "Articles", icon: BookOpen },
  { href: "/actualites", label: "Actualités", icon: Newspaper },
  { href: "/publications-scientifiques", label: "Publications", icon: GraduationCap },
  { href: "/curriculum-vitae", label: "Curriculum Vitae", icon: FileText },
  { href: "/contact", label: "Contact", icon: Mail },
];

import { BookOpen, Building2, Compass, Landmark, Link2, Mail, MapPin, Server } from "lucide-react";
import Link from "next/link";
import { GEOMATICK_URL, GEOMAZONE_URL, KERZATA_URL, LINKEDIN_URL, NAV, NOTEURBA_URL, SITE_NAME } from "@/lib/site";

const EXTERNAL = [
  { href: GEOMAZONE_URL, label: "SAS GEOMAZONE", icon: Building2 },
  { href: KERZATA_URL, label: "SAS KerZata", icon: Server },
  { href: NOTEURBA_URL, label: "NoteUrba", icon: Landmark },
  { href: GEOMATICK_URL, label: "Blog Geomatick", icon: BookOpen },
  { href: LINKEDIN_URL, label: "LinkedIn", icon: Link2 },
];

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-brand text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 text-lg font-semibold text-white">
            <Compass size={20} className="text-accent" aria-hidden /> {SITE_NAME}
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            Docteur en géographie, consultant en géomatique : SIG, télédétection, imagerie drone et bases de données
            géographiques.
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm">
            <MapPin size={16} className="text-accent" aria-hidden /> Morbihan (Bretagne), France
          </p>
        </div>
        <nav aria-label="Plan du site">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Plan du site</p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex items-center gap-2 hover:text-accent">
                  <item.icon size={15} aria-hidden /> {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Ailleurs sur le web</p>
          <ul className="mt-3 space-y-2 text-sm">
            {EXTERNAL.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-accent">
                  <item.icon size={15} aria-hidden /> {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="mailto:contact@geomazone.com" className="inline-flex items-center gap-2 hover:text-accent">
                <Mail size={15} aria-hidden /> contact@geomazone.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-white/60">
          © {new Date().getFullYear()} • {SITE_NAME} • Tous droits réservés
        </p>
      </div>
    </footer>
  );
}

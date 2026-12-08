import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-black/5 bg-brand text-white/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} • {SITE_NAME} • Tous droits réservés
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <a className="hover:text-accent" href="https://geomazone.com" target="_blank" rel="noopener">
              SAS GEOMAZONE
            </a>
          </li>
          <li>
            <a className="hover:text-accent" href="https://www.geomatick.com" target="_blank" rel="noopener">
              Blog Geomatick
            </a>
          </li>
          <li>
            <a
              className="hover:text-accent"
              href="https://www.linkedin.com/in/florian-delahaye-017514105/"
              target="_blank"
              rel="noopener"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <Link className="hover:text-accent" href="/contact">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import { SITE_NAME } from "./site";

/** Image de partage générée par app/opengraph-image.tsx. */
const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Florian DELAHAYE - Docteur en géographie, expert SIG, télédétection et imagerie aérienne",
};

/**
 * Métadonnées d'une page : title, description, canonical et Open Graph complets.
 * Next remplace (et ne fusionne pas) l'objet openGraph du layout : on le redonne
 * donc en entier ici, avec og:url = canonical.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: SITE_NAME,
      url: path,
      title: absoluteTitle ? title : `${title} | ${SITE_NAME}`,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", images: [SHARE_IMAGE.url] },
  };
}

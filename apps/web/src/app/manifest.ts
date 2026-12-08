import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Florian DELAHAYE — Géomatique",
    short_name: "F. DELAHAYE",
    description: "Site personnel de Florian DELAHAYE, docteur en géographie et consultant en géomatique.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbfaf7",
    theme_color: "#0f3d4c",
    lang: "fr",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

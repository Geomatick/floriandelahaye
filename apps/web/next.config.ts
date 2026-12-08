import { config } from "dotenv";
import type { NextConfig } from "next";
import { resolve } from "node:path";

// Un seul .env à la racine du monorepo (en conteneur, les variables viennent d'env_file).
config({ path: resolve(process.cwd(), "../../.env"), quiet: true });

// En production, Apache relaie /api vers l'API (apache/floriandelahaye.conf).
// En développement, cette réécriture fait la même chose.
const API_ORIGIN = process.env.API_ORIGIN ?? `http://127.0.0.1:${process.env.API_PORT ?? 3061}`;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.geomatick.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "geomatick.com", pathname: "/wp-content/uploads/**" },
    ],
  },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_ORIGIN}/api/:path*` }];
  },
  async redirects() {
    // Anciennes adresses WordPress.
    return [
      { source: "/feed", destination: "/articles", permanent: true },
      { source: "/feed/:path*", destination: "/articles", permanent: true },
      { source: "/blog", destination: "/articles", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;

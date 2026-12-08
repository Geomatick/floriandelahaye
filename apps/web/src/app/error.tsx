"use client";

import { RefreshCw, TriangleAlert } from "lucide-react";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <TriangleAlert size={48} className="mx-auto text-accent" aria-hidden />
      <h1 className="mt-4 text-2xl font-bold text-brand">Une erreur est survenue</h1>
      <p className="mt-2 text-muted">Le contenu est momentanément indisponible. Merci de réessayer dans un instant.</p>
      <button type="button" onClick={reset} className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-light">
        <RefreshCw size={18} aria-hidden /> Réessayer
      </button>
    </div>
  );
}

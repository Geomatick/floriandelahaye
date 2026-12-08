"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-2xl font-bold text-brand">Une erreur est survenue</h1>
      <p className="mt-2 text-muted">Le contenu est momentanément indisponible. Merci de réessayer dans un instant.</p>
      <button type="button" onClick={reset} className="mt-8 rounded-lg bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-light">
        Réessayer
      </button>
    </div>
  );
}

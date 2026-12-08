import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="text-6xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-2xl font-bold text-brand">Page introuvable</h1>
      <p className="mt-2 text-muted">Cette page n&apos;existe pas ou a été déplacée.</p>
      <Link href="/" className="mt-8 inline-block rounded-lg bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-light">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}

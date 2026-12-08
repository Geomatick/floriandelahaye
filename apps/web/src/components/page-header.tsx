export function PageHeader({ title, intro, eyebrow }: { title: string; intro?: React.ReactNode; eyebrow?: string }) {
  return (
    <div className="border-b border-black/5 bg-gradient-to-b from-brand/[0.06] to-transparent">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-12">
        {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">{eyebrow}</p>}
        <h1 className="text-3xl font-bold tracking-tight text-brand sm:text-4xl">{title}</h1>
        {intro && <div className="mt-4 max-w-3xl text-lg text-muted">{intro}</div>}
      </div>
    </div>
  );
}

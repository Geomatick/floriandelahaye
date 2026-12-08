import type { LucideIcon } from "lucide-react";

export function PageHeader({
  title,
  intro,
  eyebrow,
  icon: Icon,
}: {
  title: string;
  intro?: React.ReactNode;
  eyebrow?: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="border-b border-black/5 bg-gradient-to-b from-brand/[0.06] to-transparent">
      <div className="mx-auto flex max-w-6xl items-start gap-5 px-5 pb-10 pt-12">
        {Icon && (
          <span className="hidden size-14 shrink-0 items-center justify-center rounded-2xl bg-brand text-accent shadow-sm sm:flex">
            <Icon size={28} aria-hidden />
          </span>
        )}
        <div>
          {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">{eyebrow}</p>}
          <h1 className="text-3xl font-bold tracking-tight text-brand sm:text-4xl">{title}</h1>
          {intro && <div className="mt-4 max-w-3xl text-lg text-muted">{intro}</div>}
        </div>
      </div>
    </div>
  );
}

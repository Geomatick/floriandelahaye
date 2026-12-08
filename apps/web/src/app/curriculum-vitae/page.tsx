import { PUBLICATION_CATEGORIES } from "@floriandelahaye/shared";
import { Briefcase, GraduationCap, Languages, Link2, Mail, MapPin, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { getCv, getPublications } from "@/lib/api";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description:
    "CV de Florian DELAHAYE : docteur en géographie, 17 ans d'expérience en télédétection, SIG, imagerie drone et bases de données géographiques.",
  alternates: { canonical: "/curriculum-vitae" },
};

function Section({ icon: Icon, title, children }: { icon: typeof Briefcase; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="flex items-center gap-2 border-b border-brand/10 pb-2 text-xl font-bold text-brand">
        <Icon size={22} className="text-accent" aria-hidden /> {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default async function CvPage() {
  const [cv, publications] = await Promise.all([getCv(), getPublications()]);
  const { profile } = cv;
  const journals = publications.filter((p) => p.category === "JOURNAL");

  return (
    <>
      <PageHeader eyebrow="Curriculum Vitae" title={profile.fullName} intro={profile.headline} />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="text-lg leading-relaxed text-foreground/85">{profile.summary}</p>

          <div className="mt-12">
            <Section icon={Briefcase} title="Expérience professionnelle">
              <ol className="space-y-8">
                {cv.experiences.map((e) => (
                  <li key={e.id} className="grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-6">
                    <div className="text-sm font-semibold text-brand-light">
                      {e.period}
                      {e.location && <p className="mt-0.5 font-normal text-muted">{e.location}</p>}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{e.role}</h3>
                      <p className="text-sm font-medium text-brand">{e.organization}</p>
                      {e.summary && <p className="mt-2 text-sm leading-relaxed text-foreground/85">{e.summary}</p>}
                      {e.highlights.length > 0 && (
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-foreground/85 marker:text-accent">
                          {e.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </Section>

            <Section icon={GraduationCap} title="Formation">
              <ul className="space-y-6">
                {cv.education.map((ed) => (
                  <li key={ed.id} className="grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-6">
                    <p className="text-sm font-semibold text-brand-light">{ed.period ?? ""}</p>
                    <div>
                      <h3 className="font-semibold">{ed.degree}</h3>
                      <p className="text-sm text-brand">{ed.institution}</p>
                      {ed.details && <p className="mt-1 text-sm italic text-foreground/80">{ed.details}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </Section>

            <Section icon={Wrench} title="Compétences">
              <div className="grid gap-6 sm:grid-cols-2">
                {cv.skills.map((s) => (
                  <div key={s.id} className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
                    <h3 className="font-semibold text-brand">{s.name}</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-foreground/85 marker:text-accent">
                      {s.items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>

            {cv.extras.map((x) => (
              <section key={x.id} className="mt-10">
                <h2 className="border-b border-brand/10 pb-2 text-lg font-bold text-brand">{x.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-foreground/85">{x.content}</p>
              </section>
            ))}

            {journals.length > 0 && (
              <section className="mt-10">
                <h2 className="border-b border-brand/10 pb-2 text-lg font-bold text-brand">
                  {PUBLICATION_CATEGORIES.JOURNAL} (sélection)
                </h2>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-foreground/85">
                  {journals.map((p) => (
                    <li key={p.id}>
                      {p.authors} ({p.year}). <em>{p.title}</em>. {p.venue}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm">
                  <Link href="/publications-scientifiques" className="font-semibold text-brand-light hover:underline">
                    Toutes les publications →
                  </Link>
                </p>
              </section>
            )}
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="font-bold text-brand">Coordonnées</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {profile.location && (
                <li className="flex items-start gap-2">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden /> {profile.location}
                </li>
              )}
              <li className="flex items-start gap-2">
                <Mail size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                <a href={`mailto:${profile.email}`} className="break-all text-brand-light hover:underline">
                  {profile.email}
                </a>
              </li>
              {profile.linkedinUrl && (
                <li className="flex items-start gap-2">
                  <Link2 size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                  <a href={profile.linkedinUrl} target="_blank" rel="noopener" className="text-brand-light hover:underline">
                    LinkedIn
                  </a>
                </li>
              )}
            </ul>
            {profile.companyName && profile.companyUrl && (
              <p className="mt-4 border-t border-black/5 pt-4 text-sm text-muted">
                Président de{" "}
                <a href={profile.companyUrl} target="_blank" rel="noopener" className="font-semibold text-brand-light hover:underline">
                  {profile.companyName}
                </a>
              </p>
            )}
          </div>

          <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 font-bold text-brand">
              <Languages size={18} className="text-accent" aria-hidden /> Langues
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {cv.languages.map((l) => (
                <li key={l.id} className="flex justify-between gap-4">
                  <span className="font-medium">{l.name}</span>
                  <span className="text-right text-muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>

          {profile.yearsOfExperience && (
            <div className="rounded-xl bg-brand p-6 text-white shadow-sm">
              <p className="text-4xl font-bold text-accent">{profile.yearsOfExperience} ans</p>
              <p className="mt-1 text-sm text-white/85">
                d&apos;expérience en télédétection, SIG, cartographie et bases de données géographiques.
              </p>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}

import { PUBLICATION_CATEGORIES } from "@floriandelahaye/shared";
import {
  ArrowRight,
  Award,
  BookMarked,
  Briefcase,
  Building2,
  CalendarDays,
  Car,
  Code2,
  Database,
  FileText,
  Globe2,
  GraduationCap,
  Languages,
  Mail,
  Map,
  MapPin,
  Plane,
  Presentation,
  Satellite,
  Send,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { getCv, getPublications } from "@/lib/api";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumb, profilePage } from "@/lib/schema";
import { LanguageFlag } from "@/components/flag";
import { COMPANIES, PORTRAIT } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Curriculum Vitae",
  description:
    "CV de Florian DELAHAYE : docteur en géographie, 17 ans d'expérience en télédétection, SIG, imagerie drone et bases de données géographiques.",
  path: "/curriculum-vitae",
});

/** Icône d'un groupe de compétences, d'après son intitulé. */
const SKILL_ICONS: [RegExp, LucideIcon][] = [
  [/télédétection|imagerie/i, Satellite],
  [/sig|cartographie/i, Map],
  [/données|idg/i, Database],
  [/programmation|automatisation/i, Code2],
  [/terrain/i, MapPin],
  [/capacités|formation/i, Users],
];
const skillIcon = (name: string) => SKILL_ICONS.find(([re]) => re.test(name))?.[1] ?? Wrench;

const EXTRA_ICONS: [RegExp, LucideIcon][] = [
  [/international/i, Globe2],
  [/enseignement/i, Presentation],
  [/communauté|organisation/i, Users],
  [/divers/i, Car],
];
const extraIcon = (title: string) => EXTRA_ICONS.find(([re]) => re.test(title))?.[1] ?? Award;

function Section({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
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
      <JsonLd data={profilePage()} />
      <JsonLd data={breadcrumb([{ name: "Curriculum Vitae", path: "/curriculum-vitae" }])} />
      <PageHeader icon={FileText} eyebrow="Curriculum Vitae" title={profile.fullName} intro={profile.headline} />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="text-lg leading-relaxed text-foreground/85">{profile.summary}</p>

          <div className="mt-12">
            <Section icon={Briefcase} title="Expérience professionnelle">
              <ol className="space-y-8">
                {cv.experiences.map((e) => (
                  <li key={e.id} className="grid gap-1 sm:grid-cols-[160px_1fr] sm:gap-6">
                    <div className="text-sm">
                      <p className="flex items-center gap-1.5 font-semibold text-brand-light">
                        <CalendarDays size={14} className="shrink-0" aria-hidden /> {e.period}
                      </p>
                      {e.location && (
                        <p className="mt-1 flex items-start gap-1.5 text-muted">
                          <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden /> {e.location}
                        </p>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{e.role}</h3>
                      <p className="flex items-start gap-1.5 text-sm font-medium text-brand">
                        <Building2 size={14} className="mt-0.5 shrink-0" aria-hidden /> {e.organization}
                      </p>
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
                  <li key={ed.id} className="grid gap-1 sm:grid-cols-[160px_1fr] sm:gap-6">
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-brand-light">
                      {ed.period ? (
                        <>
                          <CalendarDays size={14} aria-hidden /> {ed.period}
                        </>
                      ) : (
                        <>
                          {/drone/i.test(ed.degree) ? <Plane size={14} aria-hidden /> : <Award size={14} aria-hidden />} Certificat
                        </>
                      )}
                    </p>
                    <div>
                      <h3 className="font-semibold">{ed.degree}</h3>
                      <p className="flex items-start gap-1.5 text-sm text-brand">
                        <Building2 size={14} className="mt-0.5 shrink-0" aria-hidden /> {ed.institution}
                      </p>
                      {ed.details && <p className="mt-1 text-sm italic text-foreground/80">{ed.details}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </Section>

            <Section icon={Wrench} title="Compétences">
              <div className="grid gap-6 sm:grid-cols-2">
                {cv.skills.map((s) => {
                  const Icon = skillIcon(s.name);
                  return (
                    <div key={s.id} className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
                      <h3 className="flex items-center gap-2 font-semibold text-brand">
                        <span className="flex size-9 items-center justify-center rounded-lg bg-brand/5 text-brand-light">
                          <Icon size={18} aria-hidden />
                        </span>
                        {s.name}
                      </h3>
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-foreground/85 marker:text-accent">
                        {s.items.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </Section>

            {cv.extras.map((x) => {
              const Icon = extraIcon(x.title);
              return (
                <section key={x.id} className="mt-10">
                  <h2 className="flex items-center gap-2 border-b border-brand/10 pb-2 text-lg font-bold text-brand">
                    <Icon size={20} className="text-accent" aria-hidden /> {x.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">{x.content}</p>
                </section>
              );
            })}

            {journals.length > 0 && (
              <section className="mt-10">
                <h2 className="flex items-center gap-2 border-b border-brand/10 pb-2 text-lg font-bold text-brand">
                  <BookMarked size={20} className="text-accent" aria-hidden /> {PUBLICATION_CATEGORIES.JOURNAL} (sélection)
                </h2>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-foreground/85">
                  {journals.map((p) => (
                    <li key={p.id}>
                      {p.authors} ({p.year}). <em>{p.title}</em>. {p.venue}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm">
                  <Link href="/publications-scientifiques" className="inline-flex items-center gap-1 font-semibold text-brand-light hover:underline">
                    Toutes les publications <ArrowRight size={15} aria-hidden />
                  </Link>
                </p>
              </section>
            )}
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
            <Image
              src={PORTRAIT}
              alt="Portrait de Florian DELAHAYE"
              width={120}
              height={120}
              className="mx-auto size-28 rounded-full border-4 border-brand/10 object-cover"
            />
            <h2 className="mt-4 text-center font-bold text-brand">Coordonnées</h2>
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
                  <Image src="/images/logos/linkedin.svg" alt="" width={20} height={20} unoptimized className="mt-0.5 size-5 shrink-0" />
                  <a href={profile.linkedinUrl} target="_blank" rel="noopener" className="text-brand-light hover:underline">
                    LinkedIn
                  </a>
                </li>
              )}
              {COMPANIES.map((c) => (
                <li key={c.id} className="flex items-start gap-2">
                  <Image src={c.logo} alt="" width={20} height={20} unoptimized className="mt-0.5 size-5 shrink-0" />
                  <span>
                    Président de{" "}
                    <a href={c.url} target="_blank" rel="noopener" className="font-semibold text-brand-light hover:underline">
                      {c.legalName}
                    </a>
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-light"
            >
              <Send size={16} aria-hidden /> Me contacter
            </Link>
          </div>

          <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 font-bold text-brand">
              <Languages size={18} className="text-accent" aria-hidden /> Langues
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {cv.languages.map((l) => (
                <li key={l.id} className="flex justify-between gap-4">
                  <span className="flex items-center gap-1.5 font-medium">
                    <LanguageFlag language={l.name} /> {l.name}
                  </span>
                  <span className="text-right text-muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>

          {profile.yearsOfExperience && (
            <div className="rounded-xl bg-brand p-6 text-white shadow-sm">
              <Award size={28} className="text-accent" aria-hidden />
              <p className="mt-2 text-4xl font-bold text-accent">{profile.yearsOfExperience} ans</p>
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

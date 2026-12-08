import { Building2, Clock, GraduationCap, Mail, Map, MapPin, MessageSquare, Plane, Satellite, Users } from "lucide-react";
import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { getCv } from "@/lib/api";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumb } from "@/lib/schema";
import { COMPANIES, PORTRAIT } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contacter Florian DELAHAYE pour une mission SIG, de télédétection ou d'imagerie drone, une formation QGIS/PostGIS ou une question de géomatique.",
  path: "/contact",
});

const TOPICS = [
  { icon: Map, label: "Mission SIG, webSIG ou base de données PostGIS" },
  { icon: Satellite, label: "Télédétection et suivi de l'occupation des sols" },
  { icon: Plane, label: "Acquisition et traitement d'images drone" },
  { icon: GraduationCap, label: "Formation QGIS, PostGIS, serveurs cartographiques" },
  { icon: Users, label: "Projet de coopération internationale" },
  { icon: Building2, label: "Plateforme SaaS sur mesure avec KerZata" },
];

export default async function ContactPage() {
  const { profile } = await getCv();

  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Contact", path: "/contact" }])} />
      <PageHeader
        icon={MessageSquare}
        eyebrow="Contact"
        title="Me contacter"
        intro="Une mission, une formation ou une question sur la géomatique ? Écrivez-moi, je réponds personnellement à chaque message."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1fr_340px]">
        <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="flex items-center gap-2 text-lg font-bold text-brand">
            <Mail size={20} className="text-accent" aria-hidden /> Envoyer un message
          </h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
        <aside className="space-y-6 text-sm">
          <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <Image src={PORTRAIT} alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
              <div>
                <p className="font-bold text-brand">{profile.fullName}</p>
                <p className="text-xs text-muted">Consultant en géomatique</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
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
                  <a href={c.url} target="_blank" rel="noopener" className="text-brand-light hover:underline">
                    {c.legalName}
                  </a>
                </li>
              ))}
              {profile.location && (
                <li className="flex items-start gap-2">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden /> {profile.location}
                </li>
              )}
              <li className="flex items-start gap-2">
                <Clock size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden /> Réponse sous 48 h ouvrées
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="font-bold text-brand">Je peux vous accompagner pour</h2>
            <ul className="mt-4 space-y-3">
              {TOPICS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-start gap-2">
                  <Icon size={18} className="mt-0.5 shrink-0 text-brand-light" aria-hidden /> {label}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}

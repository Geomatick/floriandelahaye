import { Link2, Mail } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/page-header";
import { getCv } from "@/lib/api";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contacter Florian DELAHAYE, consultant en géomatique (SIG, télédétection, drone).",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const { profile } = await getCv();

  return (
    <>
      <PageHeader eyebrow="Contact" title="Me contacter" intro="Une mission, une formation ou une question sur la géomatique ? Écrivez-moi." />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1fr_320px]">
        <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
          <ContactForm />
        </div>
        <aside className="space-y-4 text-sm">
          <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
            <p className="font-bold text-brand">{profile.fullName}</p>
            <ul className="mt-4 space-y-3">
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
          </div>
        </aside>
      </div>
    </>
  );
}

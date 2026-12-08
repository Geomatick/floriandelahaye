"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { contactInputSchema, type ApiErrorBody, type ContactInput } from "@floriandelahaye/shared";
import { AlertCircle, AtSign, CheckCircle2, Loader2, MessageSquare, Send, Type, UserRound } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

const inputClass =
  "mt-1 w-full rounded-lg border border-black/15 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-brand-light focus:ring-2 focus:ring-brand-light/20 aria-[invalid=true]:border-red-500";

export function ContactForm() {
  const [status, setStatus] = useState<{ kind: "success" | "error"; message: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactInputSchema), defaultValues: { website: "" } });

  const onSubmit = handleSubmit(async (values) => {
    setStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const body = (await res.json().catch(() => null)) as (Partial<ApiErrorBody> & { message?: string }) | null;
      if (!res.ok) {
        const message =
          res.status === 429
            ? "Trop de messages envoyés. Merci de réessayer plus tard."
            : typeof body?.message === "string" && res.status < 500
              ? body.message
              : "L'envoi a échoué. Merci de réessayer ou d'écrire directement par e-mail.";
        setStatus({ kind: "error", message });
        return;
      }
      reset();
      setStatus({ kind: "success", message: typeof body?.message === "string" ? body.message : "Message envoyé." });
    } catch {
      setStatus({ kind: "error", message: "Connexion impossible. Merci de réessayer." });
    }
  });

  if (status?.kind === "success") {
    return (
      <div role="status" className="flex flex-col items-center py-10 text-center">
        <CheckCircle2 size={48} className="text-green-600" aria-hidden />
        <p className="mt-4 text-lg font-semibold text-brand">{status.message}</p>
        <p className="mt-1 text-sm text-muted">Je vous répondrai dans les meilleurs délais.</p>
        <button type="button" className="mt-6 text-sm font-semibold text-brand-light hover:underline" onClick={() => setStatus(null)}>
          Envoyer un autre message
        </button>
      </div>
    );
  }

  const field = (name: keyof ContactInput) => ({
    id: `contact-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    ...register(name),
  });
  const error = (name: keyof ContactInput) =>
    errors[name] && (
      <p id={`contact-${name}-error`} className="mt-1 text-xs text-red-600">
        {errors[name]?.message}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="flex items-center gap-1.5 text-sm font-medium">
            <UserRound size={15} className="text-brand-light" aria-hidden />
            Nom
          </label>
          <input type="text" autoComplete="name" className={inputClass} {...field("name")} />
          {error("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="flex items-center gap-1.5 text-sm font-medium">
            <AtSign size={15} className="text-brand-light" aria-hidden />
            E-mail
          </label>
          <input type="email" autoComplete="email" className={inputClass} {...field("email")} />
          {error("email")}
        </div>
      </div>
      <div>
        <label htmlFor="contact-subject" className="flex items-center gap-1.5 text-sm font-medium">
          <Type size={15} className="text-brand-light" aria-hidden />
          Objet
        </label>
        <input type="text" className={inputClass} {...field("subject")} />
        {error("subject")}
      </div>
      <div>
        <label htmlFor="contact-message" className="flex items-center gap-1.5 text-sm font-medium">
          <MessageSquare size={15} className="text-brand-light" aria-hidden />
          Message
        </label>
        <textarea rows={7} className={inputClass} {...field("message")} />
        {error("message")}
      </div>
      {/* Champ piège pour les robots, invisible pour les humains. */}
      <div className="hidden" aria-hidden>
        <label htmlFor="contact-website">Site web</label>
        <input type="text" tabIndex={-1} autoComplete="off" {...field("website")} />
      </div>

      {status?.kind === "error" && (
        <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden /> {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold text-white shadow transition hover:bg-brand-light disabled:opacity-60"
      >
        {isSubmitting ? <Loader2 size={18} className="animate-spin" aria-hidden /> : <Send size={18} aria-hidden />}
        Envoyer
      </button>
      <p className="text-xs text-muted">
        Vos nom, e-mail et message servent uniquement à vous répondre ; ils ne sont transmis à aucun tiers.
      </p>
    </form>
  );
}

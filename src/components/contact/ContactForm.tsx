"use client";

import { CircleCheck, LoaderCircle, Send, TriangleAlert } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/ButtonLink";
import type { Dictionary } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "mailto" }
  | { kind: "error"; message: string };

type ContactFormProps = {
  email: string;
  formspreeId: string;
  dict: Dictionary["contact"]["form"];
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "w-full rounded-xl border border-border bg-bg-elevated/70 px-4 py-3 text-sm text-fg placeholder:text-fg-subtle transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none";

export function ContactForm({ email, formspreeId, dict }: ContactFormProps) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const useFormspree = formspreeId.length > 0;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !from || !message) {
      setStatus({ kind: "error", message: dict.required });
      return;
    }
    if (!EMAIL_PATTERN.test(from)) {
      setStatus({ kind: "error", message: dict.invalidEmail });
      return;
    }

    if (useFormspree) {
      setStatus({ kind: "sending" });
      try {
        const response = await fetch(`https://formspree.io/f/${encodeURIComponent(formspreeId)}`, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ name, email: from, subject, message }),
        });
        if (!response.ok) throw new Error(`Request failed with ${response.status}`);
        form.reset();
        setStatus({ kind: "success" });
      } catch {
        setStatus({ kind: "error", message: dict.error });
      }
      return;
    }

    const body = `${message}\n\n— ${name} (${from})`;
    const mailto = `mailto:${email}?subject=${encodeURIComponent(subject || `Portfolio contact from ${name}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setStatus({ kind: "mailto" });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="glass space-y-4 rounded-3xl p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="contact-name" label={dict.name}>
          <input id="contact-name" name="name" type="text" autoComplete="name" required placeholder={dict.namePlaceholder} className={inputClass} />
        </Field>
        <Field id="contact-email" label={dict.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            dir="ltr"
            placeholder={dict.emailPlaceholder}
            className={cn(inputClass, "rtl:text-right")}
          />
        </Field>
      </div>
      <Field id="contact-subject" label={dict.subject}>
        <input id="contact-subject" name="subject" type="text" placeholder={dict.subjectPlaceholder} className={inputClass} />
      </Field>
      <Field id="contact-message" label={dict.message}>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder={dict.messagePlaceholder}
          className={cn(inputClass, "resize-y")}
        />
      </Field>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-fg-subtle sm:max-w-xs">{useFormspree ? dict.formNote : dict.mailtoNote}</p>
        <button type="submit" disabled={status.kind === "sending"} className={buttonClass("primary", "shrink-0")}>
          {status.kind === "sending" ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden />
              {dict.sending}
            </>
          ) : (
            <>
              <Send className="size-4 rtl:-scale-x-100" aria-hidden />
              {useFormspree ? dict.submitForm : dict.submitMailto}
            </>
          )}
        </button>
      </div>

      <div aria-live="polite" role="status">
        {status.kind === "success" ? (
          <p className="flex items-start gap-2 rounded-xl bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300">
            <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
            {dict.success}
          </p>
        ) : null}
        {status.kind === "mailto" ? (
          <p className="rounded-xl bg-primary/10 p-3 text-sm text-fg-muted">
            {dict.mailtoOpened}{" "}
            <a href={`mailto:${email}`} className="font-semibold text-primary underline-offset-4 hover:underline">
              {email}
            </a>
          </p>
        ) : null}
        {status.kind === "error" ? (
          <p className="flex items-start gap-2 rounded-xl bg-rose-500/10 p-3 text-sm text-rose-700 dark:text-rose-300">
            <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
            {status.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium text-fg">
        {label}
      </label>
      {children}
    </div>
  );
}

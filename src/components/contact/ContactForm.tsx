import { useState, type FormEvent } from "react";
import { isRecord, type ValidationError } from "@/lib/validation";
import { fieldClassName } from "@/components/forms/fieldClassName";
import { apiErrorsToFieldErrors, validateContactForm, type ContactFormValue } from "./contactFormValidation";

const EMPTY_FORM: ContactFormValue = { name: "", email: "", subject: "", message: "" };

function isValidationErrorArray(value: unknown): value is ValidationError[] {
  return (
    Array.isArray(value) &&
    value.every((item) => isRecord(item) && typeof item.field === "string" && typeof item.message === "string")
  );
}

/** Contact form — submits to /api/contact, no page reload, inline success/error feedback. */
export function ContactForm() {
  const [form, setForm] = useState<ContactFormValue>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function updateField(field: keyof ContactFormValue, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const localErrors = validateContactForm(form);
    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setFormError("Please fix the errors below and try again.");
      return;
    }

    setSubmitting(true);
    setFormError(null);
    setFieldErrors({});

    let response: Response;
    try {
      response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });
    } catch {
      setFormError("Network error — please check your connection and try again.");
      setSubmitting(false);
      return;
    }

    let data: unknown;
    try {
      data = await response.json();
    } catch {
      setFormError("Something went wrong while sending your message. Please try again.");
      setSubmitting(false);
      return;
    }

    if (!response.ok) {
      if (isRecord(data) && isValidationErrorArray(data.errors)) {
        setFieldErrors(apiErrorsToFieldErrors(data.errors));
        setFormError("Please fix the errors below and try again.");
      } else if (isRecord(data) && typeof data.message === "string") {
        setFormError(data.message);
      } else {
        setFormError("Something went wrong while sending your message. Please try again.");
      }
      setSubmitting(false);
      return;
    }

    setSubmitting(false);
    setSubmitted(true);
    setForm(EMPTY_FORM);
  }

  if (submitted) {
    return (
      <div className="reveal is-visible rounded-2xl border border-emerald-300/60 bg-emerald-50 p-8 text-center dark:border-emerald-900/60 dark:bg-emerald-950/30">
        <h2 className="text-lg font-semibold text-emerald-800 dark:text-emerald-300">Message sent</h2>
        <p className="mt-2 text-sm text-emerald-800/80 dark:text-emerald-300/80">
          Thanks for reaching out — we typically reply within one or two business days.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 inline-flex h-10 items-center justify-center rounded-full border border-emerald-600/40 px-5 text-sm font-medium text-emerald-800 transition-colors duration-150 hover:bg-emerald-100 dark:text-emerald-300 dark:hover:bg-emerald-900/40"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {formError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
        >
          {formError}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
            Name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            className={fieldClassName(!!fieldErrors.name, "mt-1.5 h-11")}
          />
          {fieldErrors.name && <p className="animate-field-error mt-1 text-xs text-rose-600">{fieldErrors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            className={fieldClassName(!!fieldErrors.email, "mt-1.5 h-11")}
          />
          {fieldErrors.email && <p className="animate-field-error mt-1 text-xs text-rose-600">{fieldErrors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
          Subject
        </label>
        <input
          id="subject"
          type="text"
          value={form.subject}
          onChange={(event) => updateField("subject", event.target.value)}
          className={fieldClassName(!!fieldErrors.subject, "mt-1.5 h-11")}
        />
        {fieldErrors.subject && <p className="animate-field-error mt-1 text-xs text-rose-600">{fieldErrors.subject}</p>}
      </div>

      <div>
        <label htmlFor="message" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
          Message
        </label>
        <textarea
          id="message"
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="Tell us about the trip you're planning — dates, group size, anything you're unsure about."
          className={fieldClassName(!!fieldErrors.message, "mt-1.5 min-h-[160px] resize-y")}
        />
        {fieldErrors.message && <p className="animate-field-error mt-1 text-xs text-rose-600">{fieldErrors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 items-center justify-center rounded-full bg-[#4a5f85] px-8 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 dark:bg-[#8fa3d8] dark:text-[#0a0a0a]"
      >
        {submitting ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

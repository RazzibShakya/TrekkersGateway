import { useState, type FormEvent } from "react";
import { useRouter } from "next/router";
import type { Trek } from "@/data/treks";
import { isRecord, type ValidationError } from "@/lib/validation";
import { fieldClassName } from "@/components/forms/fieldClassName";
import { TravelerFields } from "./TravelerFields";
import {
  apiErrorsToFieldErrors,
  validateBookingForm,
  type BookingFormValue,
  type TravelerFormValue,
} from "./bookingFormValidation";

interface BookingFormProps {
  trek: Trek;
}

function blankTraveler(): TravelerFormValue {
  return { fullName: "", age: "" };
}

function resizeTravelers(travelers: TravelerFormValue[], size: number): TravelerFormValue[] {
  if (size === travelers.length) return travelers;
  if (size < travelers.length) return travelers.slice(0, size);
  return [...travelers, ...Array.from({ length: size - travelers.length }, blankTraveler)];
}

function isValidationErrorArray(value: unknown): value is ValidationError[] {
  return (
    Array.isArray(value) &&
    value.every((item) => isRecord(item) && typeof item.field === "string" && typeof item.message === "string")
  );
}

function todayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Full booking form: trip details, a traveler sub-form per group-size seat, contact details, and submit. */
export function BookingForm({ trek }: BookingFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<BookingFormValue>({
    startDate: "",
    groupSize: trek.groupSize.min,
    travelers: resizeTravelers([], trek.groupSize.min),
    contact: { fullName: "", email: "", phone: "", country: "" },
    specialRequests: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function clearError(field: string) {
    setFieldErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function adjustGroupSize(delta: number) {
    setForm((prev) => {
      const next = Math.min(Math.max(prev.groupSize + delta, trek.groupSize.min), trek.groupSize.max);
      if (next === prev.groupSize) return prev;
      return { ...prev, groupSize: next, travelers: resizeTravelers(prev.travelers, next) };
    });
    clearError("groupSize");
  }

  function handleTravelerChange(index: number, field: keyof TravelerFormValue, value: string) {
    setForm((prev) => ({
      ...prev,
      travelers: prev.travelers.map((traveler, i) => (i === index ? { ...traveler, [field]: value } : traveler)),
    }));
    clearError(`travelers[${index}].${field}`);
  }

  function handleContactChange(field: keyof BookingFormValue["contact"], value: string) {
    setForm((prev) => ({ ...prev, contact: { ...prev.contact, [field]: value } }));
    clearError(`contact.${field}`);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const localErrors = validateBookingForm(form, trek.groupSize);
    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setFormError("Please fix the errors below and try again.");
      return;
    }

    setSubmitting(true);
    setFormError(null);
    setFieldErrors({});

    const payload = {
      trekSlug: trek.slug,
      startDate: form.startDate,
      groupSize: form.groupSize,
      travelers: form.travelers.map((traveler) => ({
        fullName: traveler.fullName.trim(),
        age: Number(traveler.age),
      })),
      contact: {
        fullName: form.contact.fullName.trim(),
        email: form.contact.email.trim(),
        phone: form.contact.phone.trim(),
        country: form.contact.country.trim(),
      },
      specialRequests: form.specialRequests.trim() || undefined,
    };

    let response: Response;
    try {
      response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
      // Next's built-in body parser can return a plain-text 400 for malformed
      // requests, which won't parse as JSON — fall back to a generic message.
      setFormError("Something went wrong while submitting your booking. Please try again.");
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
        setFormError("Something went wrong while submitting your booking. Please try again.");
      }
      setSubmitting(false);
      return;
    }

    if (isRecord(data) && typeof data.bookingReference === "string") {
      router.push(`/booking/confirmation/${data.bookingReference}`);
      return;
    }

    setFormError(
      "Your booking request was received, but we couldn't read the confirmation reference. Please check your email or contact us."
    );
    setSubmitting(false);
  }

  const totalPrice = form.groupSize * trek.pricePerPersonUSD;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-10">
      {formError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
        >
          {formError}
        </div>
      )}

      <section>
        <h2 className="text-lg font-semibold text-[var(--foreground)]">Trip details</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="startDate" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
              Start date
            </label>
            <input
              id="startDate"
              type="date"
              min={todayDateString()}
              value={form.startDate}
              onChange={(event) => {
                setForm((prev) => ({ ...prev, startDate: event.target.value }));
                clearError("startDate");
              }}
              className={fieldClassName(!!fieldErrors.startDate, "mt-1.5 h-11")}
            />
            {fieldErrors.startDate && <p className="animate-field-error mt-1 text-xs text-rose-600">{fieldErrors.startDate}</p>}
          </div>

          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
              Group size
            </span>
            <div className="mt-1.5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => adjustGroupSize(-1)}
                disabled={form.groupSize <= trek.groupSize.min}
                aria-label="Decrease group size"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--foreground)]/15 text-lg font-medium text-[var(--foreground)] transition-[color,border-color,transform] duration-150 hover:border-[#4a5f85] active:scale-90 disabled:opacity-30 disabled:active:scale-100 motion-reduce:active:scale-100 dark:hover:border-[#8fa3d8]"
              >
                −
              </button>
              <span className="w-8 text-center text-base font-medium text-[var(--foreground)]" aria-live="polite">
                {form.groupSize}
              </span>
              <button
                type="button"
                onClick={() => adjustGroupSize(1)}
                disabled={form.groupSize >= trek.groupSize.max}
                aria-label="Increase group size"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--foreground)]/15 text-lg font-medium text-[var(--foreground)] transition-[color,border-color,transform] duration-150 hover:border-[#4a5f85] active:scale-90 disabled:opacity-30 disabled:active:scale-100 motion-reduce:active:scale-100 dark:hover:border-[#8fa3d8]"
              >
                +
              </button>
              <span className="text-xs text-[var(--foreground)]/50">
                min {trek.groupSize.min}, max {trek.groupSize.max}
              </span>
            </div>
            {fieldErrors.groupSize && <p className="animate-field-error mt-1 text-xs text-rose-600">{fieldErrors.groupSize}</p>}
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[var(--foreground)]">Travelers</h2>
        <div className="mt-4 space-y-4">
          {form.travelers.map((traveler, index) => (
            // Keyed by index (travelers only ever grow/shrink from the end),
            // so this entrance animation only plays for the newly-added
            // seat — existing traveler fieldsets keep their DOM node and
            // don't replay it when the group size changes.
            <div key={index} className="animate-traveler-enter">
              <TravelerFields
                index={index}
                traveler={traveler}
                onChange={handleTravelerChange}
                fullNameError={fieldErrors[`travelers[${index}].fullName`]}
                ageError={fieldErrors[`travelers[${index}].age`]}
              />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[var(--foreground)]">Contact details</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contactFullName" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
              Full name
            </label>
            <input
              id="contactFullName"
              type="text"
              autoComplete="name"
              value={form.contact.fullName}
              onChange={(event) => handleContactChange("fullName", event.target.value)}
              className={fieldClassName(!!fieldErrors["contact.fullName"], "mt-1.5 h-11")}
            />
            {fieldErrors["contact.fullName"] && (
              <p className="animate-field-error mt-1 text-xs text-rose-600">{fieldErrors["contact.fullName"]}</p>
            )}
          </div>
          <div>
            <label htmlFor="contactEmail" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
              Email
            </label>
            <input
              id="contactEmail"
              type="email"
              autoComplete="email"
              value={form.contact.email}
              onChange={(event) => handleContactChange("email", event.target.value)}
              className={fieldClassName(!!fieldErrors["contact.email"], "mt-1.5 h-11")}
            />
            {fieldErrors["contact.email"] && (
              <p className="animate-field-error mt-1 text-xs text-rose-600">{fieldErrors["contact.email"]}</p>
            )}
          </div>
          <div>
            <label htmlFor="contactPhone" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
              Phone
            </label>
            <input
              id="contactPhone"
              type="tel"
              autoComplete="tel"
              value={form.contact.phone}
              onChange={(event) => handleContactChange("phone", event.target.value)}
              className={fieldClassName(!!fieldErrors["contact.phone"], "mt-1.5 h-11")}
            />
            {fieldErrors["contact.phone"] && (
              <p className="animate-field-error mt-1 text-xs text-rose-600">{fieldErrors["contact.phone"]}</p>
            )}
          </div>
          <div>
            <label htmlFor="contactCountry" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
              Country
            </label>
            <input
              id="contactCountry"
              type="text"
              autoComplete="country-name"
              value={form.contact.country}
              onChange={(event) => handleContactChange("country", event.target.value)}
              className={fieldClassName(!!fieldErrors["contact.country"], "mt-1.5 h-11")}
            />
            {fieldErrors["contact.country"] && (
              <p className="animate-field-error mt-1 text-xs text-rose-600">{fieldErrors["contact.country"]}</p>
            )}
          </div>
        </div>
      </section>

      <section>
        <label htmlFor="specialRequests" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
          Special requests (optional)
        </label>
        <textarea
          id="specialRequests"
          value={form.specialRequests}
          onChange={(event) => {
            setForm((prev) => ({ ...prev, specialRequests: event.target.value }));
            clearError("specialRequests");
          }}
          placeholder="Dietary requirements, mobility considerations, celebrations — anything we should know."
          className={fieldClassName(!!fieldErrors.specialRequests, "mt-1.5 min-h-[120px] resize-y")}
        />
        {fieldErrors.specialRequests && <p className="animate-field-error mt-1 text-xs text-rose-600">{fieldErrors.specialRequests}</p>}
      </section>

      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--foreground)]/10 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-[var(--foreground)]/50">
            Total for {form.groupSize} {form.groupSize === 1 ? "traveler" : "travelers"}
          </p>
          <p className="text-2xl font-semibold text-[var(--foreground)]">${totalPrice.toLocaleString()}</p>
          <p className="mt-1 text-xs text-[var(--foreground)]/50">
            This submits a booking request, not a paid reservation — we&apos;ll follow up to confirm.
          </p>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 items-center justify-center rounded-full bg-[#4a5f85] px-8 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 dark:bg-[#8fa3d8] dark:text-[#0a0a0a]"
        >
          {submitting ? "Submitting…" : "Request Booking"}
        </button>
      </div>
    </form>
  );
}

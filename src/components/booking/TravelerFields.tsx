import { fieldClassName } from "@/components/forms/fieldClassName";
import type { TravelerFormValue } from "./bookingFormValidation";

interface TravelerFieldsProps {
  index: number;
  traveler: TravelerFormValue;
  onChange: (index: number, field: keyof TravelerFormValue, value: string) => void;
  fullNameError?: string;
  ageError?: string;
}

/** One traveler's full name + age — rendered once per person in the group. */
export function TravelerFields({ index, traveler, onChange, fullNameError, ageError }: TravelerFieldsProps) {
  return (
    <fieldset className="rounded-xl border border-[var(--foreground)]/10 p-4">
      <legend className="px-1 text-sm font-medium text-[var(--foreground)]/70">
        Traveler {index + 1}
      </legend>
      <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
        <div>
          <label
            htmlFor={`traveler-${index}-name`}
            className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50"
          >
            Full name
          </label>
          <input
            id={`traveler-${index}-name`}
            type="text"
            autoComplete="name"
            value={traveler.fullName}
            onChange={(event) => onChange(index, "fullName", event.target.value)}
            className={fieldClassName(!!fullNameError, "mt-1.5 h-11")}
          />
          {fullNameError && <p className="animate-field-error mt-1 text-xs text-rose-600">{fullNameError}</p>}
        </div>
        <div>
          <label
            htmlFor={`traveler-${index}-age`}
            className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50"
          >
            Age
          </label>
          <input
            id={`traveler-${index}-age`}
            type="number"
            min={5}
            max={100}
            value={traveler.age}
            onChange={(event) => onChange(index, "age", event.target.value)}
            className={fieldClassName(!!ageError, "mt-1.5 h-11")}
          />
          {ageError && <p className="animate-field-error mt-1 text-xs text-rose-600">{ageError}</p>}
        </div>
      </div>
    </fieldset>
  );
}

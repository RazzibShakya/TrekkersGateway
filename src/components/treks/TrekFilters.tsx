import type { Trek } from "@/data/treks";
import type { DurationBucket, PriceBucket, SortOption, TrekFilterState } from "./filterTreks";
import { DEFAULT_FILTER_STATE } from "./filterTreks";

const DIFFICULTY_OPTIONS: { value: Trek["difficulty"]; label: string }[] = [
  { value: "easy", label: "Easy" },
  { value: "moderate", label: "Moderate" },
  { value: "challenging", label: "Challenging" },
  { value: "strenuous", label: "Strenuous" },
];

const DURATION_OPTIONS: { value: DurationBucket; label: string }[] = [
  { value: "any", label: "Any length" },
  { value: "short", label: "Up to 7 days" },
  { value: "medium", label: "8–14 days" },
  { value: "long", label: "15+ days" },
];

const PRICE_OPTIONS: { value: PriceBucket; label: string }[] = [
  { value: "any", label: "Any price" },
  { value: "under-1000", label: "Under $1,000" },
  { value: "1000-2000", label: "$1,000 – $2,000" },
  { value: "over-2000", label: "Over $2,000" },
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "duration-asc", label: "Duration: shortest first" },
  { value: "duration-desc", label: "Duration: longest first" },
];

const selectClassName =
  "h-10 rounded-lg border border-[var(--foreground)]/15 bg-[var(--background)] px-3 text-sm text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--foreground)]/30 focus:border-[#4a5f85] focus:outline-none dark:focus:border-[#8fa3d8]";

interface TrekFiltersProps {
  filters: TrekFilterState;
  onChange: (filters: TrekFilterState) => void;
  countries: string[];
  resultCount: number;
}

/** Controlled filter/sort bar for the trek catalogue — all state lives in the parent page. */
export function TrekFilters({ filters, onChange, countries, resultCount }: TrekFiltersProps) {
  const hasActiveFilters =
    filters.difficulties.size > 0 ||
    filters.country !== "" ||
    filters.duration !== "any" ||
    filters.price !== "any";

  function toggleDifficulty(value: Trek["difficulty"]) {
    const next = new Set(filters.difficulties);
    if (next.has(value)) {
      next.delete(value);
    } else {
      next.add(value);
    }
    onChange({ ...filters, difficulties: next });
  }

  return (
    <div className="rounded-2xl border border-[var(--foreground)]/10 p-5 sm:p-6">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
        <fieldset>
          <legend className="mb-2 text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
            Difficulty
          </legend>
          <div className="flex flex-wrap gap-2">
            {DIFFICULTY_OPTIONS.map((option) => {
              const checked = filters.difficulties.has(option.value);
              return (
                <label
                  key={option.value}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-[color,background-color,border-color,transform] duration-150 ease-out hover:scale-[1.04] active:scale-95 motion-reduce:hover:scale-100 motion-reduce:active:scale-100 ${
                    checked
                      ? "border-[#4a5f85] bg-[#4a5f85]/10 text-[#4a5f85] dark:border-[#8fa3d8] dark:bg-[#8fa3d8]/10 dark:text-[#8fa3d8]"
                      : "border-[var(--foreground)]/15 text-[var(--foreground)]/70 hover:border-[var(--foreground)]/30"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={checked}
                    onChange={() => toggleDifficulty(option.value)}
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="country" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
            Country
          </label>
          <select
            id="country"
            className={selectClassName}
            value={filters.country}
            onChange={(event) => onChange({ ...filters, country: event.target.value })}
          >
            <option value="">All countries</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="duration" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
            Duration
          </label>
          <select
            id="duration"
            className={selectClassName}
            value={filters.duration}
            onChange={(event) => onChange({ ...filters, duration: event.target.value as DurationBucket })}
          >
            {DURATION_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="price" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
            Price
          </label>
          <select
            id="price"
            className={selectClassName}
            value={filters.price}
            onChange={(event) => onChange({ ...filters, price: event.target.value as PriceBucket })}
          >
            {PRICE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="sortBy" className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
            Sort by
          </label>
          <select
            id="sortBy"
            className={selectClassName}
            value={filters.sortBy}
            onChange={(event) => onChange({ ...filters, sortBy: event.target.value as SortOption })}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => onChange({ ...DEFAULT_FILTER_STATE, sortBy: filters.sortBy })}
            className="h-10 text-sm font-medium text-[var(--foreground)]/60 underline-offset-4 transition-colors duration-150 hover:text-[var(--foreground)] hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      <p className="mt-5 text-sm text-[var(--foreground)]/50" aria-live="polite">
        {resultCount} {resultCount === 1 ? "trek" : "treks"} found
      </p>
    </div>
  );
}

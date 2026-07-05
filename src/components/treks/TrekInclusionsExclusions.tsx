interface TrekInclusionsExclusionsProps {
  inclusions: string[];
  exclusions: string[];
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-500">
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-[var(--foreground)]/35">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** What's included / not included, side by side. */
export function TrekInclusionsExclusions({ inclusions, exclusions }: TrekInclusionsExclusionsProps) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div>
        <h3 className="text-lg font-semibold text-[var(--foreground)]">What&apos;s included</h3>
        <ul className="mt-4 space-y-2.5">
          {inclusions.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm text-[var(--foreground)]/75">
              <CheckIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-[var(--foreground)]">Not included</h3>
        <ul className="mt-4 space-y-2.5">
          {exclusions.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm text-[var(--foreground)]/75">
              <CrossIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

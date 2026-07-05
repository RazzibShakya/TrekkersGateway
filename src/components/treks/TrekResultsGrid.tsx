import type { Trek } from "@/data/treks";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import { TrekCard } from "./TrekCard";

interface TrekResultsGridProps {
  treks: Trek[];
}

/**
 * Grid of trek cards, revealed on scroll via `useRevealOnScroll`. Rendered
 * with a fresh `key` (by the parent page) whenever the filtered result set
 * changes, so this component — and its observer — remounts cleanly instead
 * of missing newly-filtered-in cards that the original observer never saw.
 */
export function TrekResultsGrid({ treks }: TrekResultsGridProps) {
  const { containerRef, isRevealed } = useRevealOnScroll<HTMLDivElement>();

  if (treks.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[var(--foreground)]/15 px-6 py-16 text-center">
        <p className="text-[var(--foreground)]/60">
          No treks match those filters. Try widening your search.
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {treks.map((trek, i) => (
        <div
          key={trek.slug}
          data-reveal-id={trek.slug}
          className={`reveal ${isRevealed(trek.slug) ? "is-visible" : ""}`}
          style={{ transitionDelay: `${Math.min(i, 5) * 60}ms` }}
        >
          <TrekCard trek={trek} />
        </div>
      ))}
    </div>
  );
}

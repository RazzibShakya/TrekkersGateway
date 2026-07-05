import type { ItineraryDay } from "@/data/treks";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

interface TrekItineraryProps {
  itinerary: ItineraryDay[];
}

/**
 * Day-by-day itinerary as a semantic ordered list along a vertical timeline
 * rail. Each day reveals on its own as it scrolls into view, with a small
 * incremental delay per day so a burst of days entering together still
 * ripples down the trail rather than snapping in as one block.
 */
export function TrekItinerary({ itinerary }: TrekItineraryProps) {
  const { containerRef, isRevealed } = useRevealOnScroll<HTMLOListElement>(0.15);

  return (
    <ol ref={containerRef} className="space-y-8">
      {itinerary.map((day, index) => {
        const revealId = `day-${day.day}`;
        return (
          <li
            key={day.day}
            data-reveal-id={revealId}
            className={`reveal relative border-l border-[var(--foreground)]/15 pl-6 ${
              isRevealed(revealId) ? "is-visible" : ""
            }`}
            style={{ transitionDelay: `${Math.min(index, 6) * 70}ms` }}
          >
            <span
              aria-hidden
              className="absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full border-2 border-[var(--background)] bg-[#4a5f85] dark:bg-[#8fa3d8]"
            />
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
              Day {day.day}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-[var(--foreground)]">{day.title}</h3>
            <p className="mt-1.5 text-sm text-[var(--foreground)]/70">{day.description}</p>
            {(day.elevationM !== undefined || day.distanceKm !== undefined) && (
              <p className="mt-2 flex gap-4 text-xs font-medium text-[var(--foreground)]/50">
                {day.elevationM !== undefined && <span>{day.elevationM.toLocaleString()} m</span>}
                {day.distanceKm !== undefined && <span>{day.distanceKm} km</span>}
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}

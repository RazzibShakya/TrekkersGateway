import type { ReactNode } from "react";
import type { Trek } from "@/data/treks";
import { DifficultyBadge } from "./DifficultyBadge";

interface TrekStatsStripProps {
  trek: Trek;
}

/** Key-facts strip: difficulty, duration, altitude, group size, seasons, price. */
export function TrekStatsStrip({ trek }: TrekStatsStripProps) {
  const stats: { label: string; value: ReactNode }[] = [
    { label: "Difficulty", value: <DifficultyBadge difficulty={trek.difficulty} /> },
    { label: "Duration", value: `${trek.durationDays} days` },
    { label: "Max altitude", value: `${trek.maxAltitudeM.toLocaleString()} m` },
    { label: "Group size", value: `${trek.groupSize.min}–${trek.groupSize.max} people` },
    { label: "Best seasons", value: trek.bestSeasons.join(", ") },
    { label: "Price", value: `$${trek.pricePerPersonUSD.toLocaleString()} / person` },
  ];

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-6 rounded-2xl border border-[var(--foreground)]/10 p-6 sm:grid-cols-3 sm:p-8">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
            {stat.label}
          </dt>
          <dd className="mt-1.5 text-base font-medium text-[var(--foreground)]">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

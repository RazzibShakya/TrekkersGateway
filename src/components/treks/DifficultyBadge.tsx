import type { Trek } from "@/data/treks";

const DIFFICULTY_STYLES: Record<Trek["difficulty"], { label: string; dot: string }> = {
  easy: { label: "Easy", dot: "bg-emerald-500" },
  moderate: { label: "Moderate", dot: "bg-amber-500" },
  challenging: { label: "Challenging", dot: "bg-orange-500" },
  strenuous: { label: "Strenuous", dot: "bg-rose-500" },
};

interface DifficultyBadgeProps {
  difficulty: Trek["difficulty"];
}

/** Small pill showing trek difficulty — a muted badge with a single colored dot, not a loud chip. */
export function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  const style = DIFFICULTY_STYLES[difficulty];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--foreground)]/10 bg-[var(--foreground)]/5 px-2.5 py-1 text-xs font-medium text-[var(--foreground)]/80">
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {style.label}
    </span>
  );
}

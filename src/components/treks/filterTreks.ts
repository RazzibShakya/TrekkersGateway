import type { Trek } from "@/data/treks";

export type DurationBucket = "any" | "short" | "medium" | "long";
export type PriceBucket = "any" | "under-1000" | "1000-2000" | "over-2000";
export type SortOption = "price-asc" | "price-desc" | "duration-asc" | "duration-desc";

export interface TrekFilterState {
  difficulties: Set<Trek["difficulty"]>;
  country: string;
  duration: DurationBucket;
  price: PriceBucket;
  sortBy: SortOption;
}

export const DEFAULT_FILTER_STATE: TrekFilterState = {
  difficulties: new Set(),
  country: "",
  duration: "any",
  price: "any",
  sortBy: "price-asc",
};

function matchesDuration(days: number, bucket: DurationBucket): boolean {
  switch (bucket) {
    case "short":
      return days <= 7;
    case "medium":
      return days >= 8 && days <= 14;
    case "long":
      return days >= 15;
    default:
      return true;
  }
}

function matchesPrice(price: number, bucket: PriceBucket): boolean {
  switch (bucket) {
    case "under-1000":
      return price < 1000;
    case "1000-2000":
      return price >= 1000 && price <= 2000;
    case "over-2000":
      return price > 2000;
    default:
      return true;
  }
}

/** Pure filter + sort over the full trek catalogue, driven by `TrekFilterState`. */
export function filterAndSortTreks(treks: Trek[], filters: TrekFilterState): Trek[] {
  const filtered = treks.filter((trek) => {
    if (filters.difficulties.size > 0 && !filters.difficulties.has(trek.difficulty)) {
      return false;
    }
    if (filters.country && trek.country !== filters.country) {
      return false;
    }
    if (!matchesDuration(trek.durationDays, filters.duration)) {
      return false;
    }
    if (!matchesPrice(trek.pricePerPersonUSD, filters.price)) {
      return false;
    }
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (filters.sortBy) {
      case "price-asc":
        return a.pricePerPersonUSD - b.pricePerPersonUSD;
      case "price-desc":
        return b.pricePerPersonUSD - a.pricePerPersonUSD;
      case "duration-asc":
        return a.durationDays - b.durationDays;
      case "duration-desc":
        return b.durationDays - a.durationDays;
      default:
        return 0;
    }
  });

  return sorted;
}

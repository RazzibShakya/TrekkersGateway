import { useMemo, useState } from "react";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import { treks as allTreks, type Trek } from "@/data/treks";
import { Seo } from "@/components/seo/Seo";
import { TrekFilters } from "@/components/treks/TrekFilters";
import { TrekResultsGrid } from "@/components/treks/TrekResultsGrid";
import { DEFAULT_FILTER_STATE, filterAndSortTreks, type TrekFilterState } from "@/components/treks/filterTreks";

export const getStaticProps: GetStaticProps<{ treks: Trek[] }> = async () => {
  return { props: { treks: allTreks } };
};

export default function TreksPage({ treks }: InferGetStaticPropsType<typeof getStaticProps>) {
  const [filters, setFilters] = useState<TrekFilterState>(DEFAULT_FILTER_STATE);

  const countries = useMemo(
    () => Array.from(new Set(treks.map((trek) => trek.country))).sort(),
    [treks]
  );

  const filteredTreks = useMemo(() => filterAndSortTreks(treks, filters), [treks, filters]);
  const resultsKey = useMemo(() => filteredTreks.map((trek) => trek.slug).join(","), [filteredTreks]);

  return (
    <>
      <Seo
        title="Treks — Guided Mountain Adventures Worldwide"
        description="Browse guided treks across Nepal, Tanzania, Patagonia, the Alps, Peru and New Zealand. Filter by difficulty, duration, country and price."
        canonicalPath="/treks"
      />

      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-12 sm:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Treks
        </h1>
        <p className="mt-3 max-w-xl text-[var(--foreground)]/70">
          Eight classic routes across four continents, each led in person by a
          guide who knows the trail. Filter below to find the one that fits
          your pace, dates and budget.
        </p>

        <div className="mt-10">
          <TrekFilters
            filters={filters}
            onChange={setFilters}
            countries={countries}
            resultCount={filteredTreks.length}
          />
        </div>

        <div className="mt-10">
          <TrekResultsGrid key={resultsKey} treks={filteredTreks} />
        </div>
      </div>
    </>
  );
}

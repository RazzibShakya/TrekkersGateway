import Image from "next/image";
import Link from "next/link";
import type { Trek } from "@/data/treks";
import { DifficultyBadge } from "./DifficultyBadge";

interface TrekCardProps {
  trek: Trek;
}

/** One trek in the `/treks` grid — cover photo, key stats, and a link through to the detail page. */
export function TrekCard({ trek }: TrekCardProps) {
  const cover = trek.images[0];

  return (
    <Link
      href={`/treks/${trek.slug}`}
      className="group block overflow-hidden rounded-2xl border border-[var(--foreground)]/10 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          quality={80}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <DifficultyBadge difficulty={trek.difficulty} />
          <span className="text-sm text-[var(--foreground)]/60">{trek.durationDays} days</span>
        </div>

        <h3 className="mt-3 text-lg font-semibold tracking-tight text-[var(--foreground)]">
          {trek.name}
        </h3>
        <p className="mt-1 text-sm text-[var(--foreground)]/60">{trek.region}</p>
        <p className="mt-3 line-clamp-2 text-sm text-[var(--foreground)]/70">{trek.summary}</p>

        <div className="mt-4 flex items-baseline justify-between border-t border-[var(--foreground)]/10 pt-4">
          <span className="text-lg font-semibold text-[var(--foreground)]">
            ${trek.pricePerPersonUSD.toLocaleString()}
          </span>
          <span className="text-xs text-[var(--foreground)]/50">per person</span>
        </div>
      </div>
    </Link>
  );
}

import Image from "next/image";
import type { Trek } from "@/data/treks";

interface TrekHeroProps {
  trek: Trek;
}

/** Banner photo + name/region for the trek detail page. Sits below the sitewide nav (not overlaid). */
export function TrekHero({ trek }: TrekHeroProps) {
  const cover = trek.images[0];

  return (
    <div className="relative h-[45vh] min-h-[320px] w-full overflow-hidden sm:h-[55vh]">
      <Image
        src={cover.src}
        alt={cover.alt}
        fill
        priority
        quality={85}
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30"
      />
      <div className="absolute inset-x-0 bottom-0 px-6 pb-8 sm:px-12 sm:pb-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium uppercase tracking-wide text-white/80 drop-shadow">
            {trek.region}
          </p>
          <h1 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-white drop-shadow-lg sm:text-5xl">
            {trek.name}
          </h1>
        </div>
      </div>
    </div>
  );
}

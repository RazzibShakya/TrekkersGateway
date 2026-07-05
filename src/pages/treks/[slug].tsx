import Link from "next/link";
import Head from "next/head";
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import { treks, getTrekBySlug, type Trek } from "@/data/treks";
import { Seo } from "@/components/seo/Seo";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import { TrekHero } from "@/components/treks/TrekHero";
import { TrekStatsStrip } from "@/components/treks/TrekStatsStrip";
import { TrekItinerary } from "@/components/treks/TrekItinerary";
import { TrekGallery } from "@/components/treks/TrekGallery";
import { TrekInclusionsExclusions } from "@/components/treks/TrekInclusionsExclusions";

const SITE_URL = "https://www.trekkersgateway.com";

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: treks.map((trek) => ({ params: { slug: trek.slug } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<{ trek: Trek }> = async ({ params }) => {
  const slug = params?.slug;
  const trek = typeof slug === "string" ? getTrekBySlug(slug) : undefined;

  if (!trek) {
    return { notFound: true };
  }

  return { props: { trek } };
};

export default function TrekDetailPage({ trek }: InferGetStaticPropsType<typeof getStaticProps>) {
  const { containerRef, isRevealed } = useRevealOnScroll<HTMLDivElement>();

  const touristTripJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: trek.name,
    description: trek.summary,
    image: trek.images.map((image) => `${SITE_URL}${image.src}`),
    touristType: "Trekkers",
    provider: {
      "@type": "Organization",
      name: "Trekkers Gateway",
      url: SITE_URL,
    },
    offers: {
      "@type": "Offer",
      price: trek.pricePerPersonUSD,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/treks/${trek.slug}`,
    },
  };

  return (
    <>
      <Seo
        title={`${trek.name} — ${trek.durationDays} Days in ${trek.region}`}
        description={trek.summary}
        canonicalPath={`/treks/${trek.slug}`}
        ogImage={trek.images[0].src}
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(touristTripJsonLd) }}
        />
      </Head>

      <TrekHero trek={trek} />

      <div ref={containerRef} className="mx-auto max-w-6xl px-6 py-14 sm:px-12 sm:py-20">
        <div
          data-reveal-id="stats"
          className={`reveal ${isRevealed("stats") ? "is-visible" : ""}`}
        >
          <TrekStatsStrip trek={trek} />
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_320px]">
          <div className="space-y-14">
            <section
              data-reveal-id="description"
              className={`reveal ${isRevealed("description") ? "is-visible" : ""}`}
            >
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                Overview
              </h2>
              <p className="mt-4 max-w-2xl text-[var(--foreground)]/70">{trek.description}</p>

              <h3 className="mt-8 text-lg font-semibold text-[var(--foreground)]">Highlights</h3>
              <ul className="mt-4 space-y-2">
                {trek.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5 text-sm text-[var(--foreground)]/75">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4a5f85] dark:bg-[#8fa3d8]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              data-reveal-id="itinerary"
              className={`reveal ${isRevealed("itinerary") ? "is-visible" : ""}`}
            >
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                Day-by-day itinerary
              </h2>
              <div className="mt-6">
                <TrekItinerary itinerary={trek.itinerary} />
              </div>
            </section>

            <section
              data-reveal-id="gallery"
              className={`reveal ${isRevealed("gallery") ? "is-visible" : ""}`}
            >
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                Gallery
              </h2>
              <div className="mt-6">
                <TrekGallery images={trek.images} />
              </div>
            </section>

            <section
              data-reveal-id="inclusions"
              className={`reveal ${isRevealed("inclusions") ? "is-visible" : ""}`}
            >
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                What&apos;s included
              </h2>
              <div className="mt-6">
                <TrekInclusionsExclusions inclusions={trek.inclusions} exclusions={trek.exclusions} />
              </div>
            </section>
          </div>

          <aside
            data-reveal-id="booking-card"
            className={`reveal h-fit rounded-2xl border border-[var(--foreground)]/10 p-6 lg:sticky lg:top-24 ${
              isRevealed("booking-card") ? "is-visible" : ""
            }`}
          >
            <p className="text-sm text-[var(--foreground)]/50">From</p>
            <p className="mt-1 text-3xl font-semibold text-[var(--foreground)]">
              ${trek.pricePerPersonUSD.toLocaleString()}
              <span className="text-base font-normal text-[var(--foreground)]/50"> / person</span>
            </p>
            <p className="mt-2 text-sm text-[var(--foreground)]/60">
              {trek.durationDays} days · max altitude {trek.maxAltitudeM.toLocaleString()}m
            </p>
            <Link
              href={`/booking/${trek.slug}`}
              className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#4a5f85] px-6 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.02] dark:bg-[#8fa3d8] dark:text-[#0a0a0a]"
            >
              Book Now
            </Link>
            <p className="mt-3 text-xs text-[var(--foreground)]/50">
              Group size {trek.groupSize.min}–{trek.groupSize.max} · Best in {trek.bestSeasons.join(", ")}
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}

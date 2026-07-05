import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import { treks, getTrekBySlug, type Trek } from "@/data/treks";
import { Seo } from "@/components/seo/Seo";
import { BookingForm } from "@/components/booking/BookingForm";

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

export default function BookingPage({ trek }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Seo
        title={`Book ${trek.name}`}
        description={`Request a booking for the ${trek.name} — ${trek.durationDays} days in ${trek.region} from $${trek.pricePerPersonUSD.toLocaleString()} per person.`}
        canonicalPath={`/booking/${trek.slug}`}
        noindex
      />

      <div className="mx-auto max-w-3xl px-6 py-14 sm:px-12 sm:py-20">
        <p className="text-sm font-medium uppercase tracking-wide text-[#4a5f85] dark:text-[#8fa3d8]">
          {trek.region}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Book {trek.name}
        </h1>
        <p className="mt-3 max-w-xl text-[var(--foreground)]/70">
          Fill in your trip details below. A member of the team will confirm
          availability and follow up by email — this is a booking request,
          not a paid reservation.
        </p>

        <div className="mt-10">
          <BookingForm trek={trek} />
        </div>
      </div>
    </>
  );
}

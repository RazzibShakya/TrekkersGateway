import Link from "next/link";
import type { ReactNode } from "react";
import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { getBookingByReference, type Booking } from "@/lib/bookingsStore";
import { Seo } from "@/components/seo/Seo";
import { BookingSuccessIcon } from "@/components/booking/BookingSuccessIcon";

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

export const getServerSideProps: GetServerSideProps<{ booking: Booking }> = async (context) => {
  const reference = context.params?.reference;
  if (typeof reference !== "string") {
    return { notFound: true };
  }

  const booking = await getBookingByReference(reference);
  if (!booking) {
    return { notFound: true };
  }

  return { props: { booking } };
};

export default function BookingConfirmationPage({
  booking,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const details: { label: string; value: ReactNode }[] = [
    { label: "Trek", value: booking.trekName },
    { label: "Start date", value: formatDate(booking.startDate) },
    { label: "Group size", value: `${booking.groupSize} ${booking.groupSize === 1 ? "traveler" : "travelers"}` },
    { label: "Total price", value: `$${booking.totalPriceUSD.toLocaleString()} USD` },
    { label: "Submitted", value: new Date(booking.createdAt).toLocaleString() },
    {
      label: "Status",
      value: (
        <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          Pending confirmation
        </span>
      ),
    },
  ];

  // The success icon (BookingSuccessIcon) settles in over ~0.6s on its own
  // (check-pop + delayed check-stroke). Everything below is staggered to
  // start landing right after, so the whole moment reads as one small
  // choreographed sequence rather than a page dump.
  const headingDelayMs = 150;
  const introDelayMs = 230;
  const referenceDelayMs = 320;
  const detailsStartDelayMs = 400;
  const detailStepMs = 50;
  const noteDelayMs = detailsStartDelayMs + details.length * detailStepMs + 60;
  const ctaDelayMs = noteDelayMs + 100;

  return (
    <>
      <Seo
        title="Booking Request Received"
        description="Your trek booking request has been received and is pending confirmation."
        canonicalPath={`/booking/confirmation/${booking.reference}`}
        noindex
      />

      <div className="mx-auto max-w-2xl px-6 py-16 text-center sm:px-12 sm:py-24">
        <BookingSuccessIcon />

        <h1
          className="fade-slide-up mt-6 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl"
          style={{ animationDelay: `${headingDelayMs}ms` }}
        >
          Booking request received
        </h1>
        <p
          className="fade-slide-up mx-auto mt-3 max-w-md text-[var(--foreground)]/70"
          style={{ animationDelay: `${introDelayMs}ms` }}
        >
          Thanks, {booking.contact.fullName.split(" ")[0]} — we&apos;ve got your request for{" "}
          <span className="font-medium text-[var(--foreground)]">{booking.trekName}</span>.
        </p>

        <div
          className="fade-slide-up mt-8 inline-flex flex-col items-center rounded-2xl border border-[var(--foreground)]/10 px-8 py-5"
          style={{ animationDelay: `${referenceDelayMs}ms` }}
        >
          <span className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
            Booking reference
          </span>
          <span className="mt-1 font-mono text-2xl font-semibold tracking-wide text-[var(--foreground)]">
            {booking.reference}
          </span>
        </div>

        <dl className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-[var(--foreground)]/10 p-6 text-left sm:grid-cols-2 sm:p-8">
          {details.map((detail, index) => (
            <div
              key={detail.label}
              className="fade-slide-up"
              style={{ animationDelay: `${detailsStartDelayMs + index * detailStepMs}ms` }}
            >
              <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground)]/50">
                {detail.label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">{detail.value}</dd>
            </div>
          ))}
        </dl>

        <div
          className="fade-slide-up mt-8 rounded-xl border border-amber-300/60 bg-amber-50 px-5 py-4 text-left text-sm text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300"
          style={{ animationDelay: `${noteDelayMs}ms` }}
        >
          <strong className="font-semibold">This is a booking request, not a confirmed reservation.</strong>{" "}
          No payment has been taken and your spot on the trek is not yet guaranteed. Our team will
          check availability and follow up at {booking.contact.email} within 1–2 business days to
          confirm final details and next steps.
        </div>

        <div
          className="fade-slide-up mt-10 flex flex-col justify-center gap-3 sm:flex-row"
          style={{ animationDelay: `${ctaDelayMs}ms` }}
        >
          <Link
            href="/treks"
            className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--foreground)]/15 px-6 text-sm font-medium text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--foreground)]/30"
          >
            Browse more treks
          </Link>
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-full bg-[#4a5f85] px-6 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.02] dark:bg-[#8fa3d8] dark:text-[#0a0a0a]"
          >
            Back to home
          </Link>
        </div>
      </div>
    </>
  );
}

import type { ReactNode } from "react";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

interface Feature {
  title: string;
  body: string;
  icon: ReactNode;
}

const FEATURES: Feature[] = [
  {
    title: "Guided Treks",
    body: "From half-day ridge walks to multi-week summit expeditions, every route is led by guides who know the terrain.",
    icon: (
      <path
        d="M3 20L9 8l4 6 3-4 5 10H3z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Expert Local Guides",
    body: "Certified mountain guides who grew up on these trails, trained in first aid, weather reading, and route-finding.",
    icon: (
      <>
        <circle cx="12" cy="7.5" r="3" strokeLinecap="round" />
        <path d="M5 20c0-3.87 3.13-7 7-7s7 3.13 7 7" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Custom Itineraries",
    body: "Tell us your pace, altitude comfort, and days available — we build the route around you, not the other way round.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" strokeLinecap="round" />
        <path d="M14.5 9.5L12 12l-2.5 2.5L12 12l2.5-2.5z" strokeLinejoin="round" />
      </>
    ),
  },
];

/** Heading + the three feature cards, revealed on scroll. */
export function FeaturesSection() {
  const { containerRef, isRevealed } = useRevealOnScroll<HTMLDivElement>();

  return (
    <section id="features" className="bg-[var(--background)] px-6 py-24 sm:px-12">
      <div ref={containerRef} className="mx-auto max-w-5xl">
        <div
          data-reveal-id="heading"
          className={`reveal ${isRevealed("heading") ? "is-visible" : ""}`}
        >
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Built for the trail, not the brochure
          </h2>
          <p className="mt-3 max-w-xl text-[var(--foreground)]/70">
            Every trip starts with a conversation, not a fixed package.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <div
              key={feature.title}
              data-reveal-id={`card-${i}`}
              className={`reveal rounded-2xl border border-[var(--foreground)]/10 p-6 ${
                isRevealed(`card-${i}`) ? "is-visible" : ""
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="text-[#4a5f85] dark:text-[#8fa3d8]"
              >
                {feature.icon}
              </svg>
              <h3 className="mt-4 text-lg font-semibold text-[var(--foreground)]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--foreground)]/70">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

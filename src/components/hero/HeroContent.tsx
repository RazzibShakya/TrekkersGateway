/**
 * Heading, copy, CTA and scroll-cue — each staggered in via `fade-slide-up`.
 * The site nav is rendered separately by the sitewide `NavBar` (fixed,
 * transparent over this hero at the top of the page), so this component
 * owns everything below it.
 */
export function HeroContent() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <h1
          className="fade-slide-up max-w-3xl text-4xl font-bold tracking-tight text-white drop-shadow-lg sm:text-6xl"
          style={{ animationDelay: "80ms" }}
        >
          Discover Your Next Summit
        </h1>
        <p
          className="fade-slide-up mt-5 max-w-xl text-base text-white/85 drop-shadow sm:text-lg"
          style={{ animationDelay: "180ms" }}
        >
          Guided treks and custom mountain itineraries, built around you and
          led by the people who know the trail best.
        </p>
        <a
          href="#features"
          className="fade-slide-up mt-8 inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-medium text-[#1a2440] transition-transform duration-200 hover:scale-105 hover:bg-white/90"
          style={{ animationDelay: "280ms" }}
        >
          Explore Treks
        </a>
      </div>

      <a
        href="#features"
        aria-label="Scroll to explore"
        className="animate-bounce-soft group mb-8 flex justify-center text-white/80"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  );
}

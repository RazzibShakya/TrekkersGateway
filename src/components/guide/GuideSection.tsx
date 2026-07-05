import Image from "next/image";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

/** "Meet your guide" — photo + copy, each fading/sliding in on scroll into view. */
export function GuideSection() {
  const { containerRef, isRevealed } = useRevealOnScroll<HTMLDivElement>();

  return (
    <section className="bg-[var(--background)] px-6 py-24 sm:px-12">
      <div
        ref={containerRef}
        className="mx-auto grid max-w-5xl items-center gap-10 sm:grid-cols-2 sm:gap-14"
      >
        <div
          data-reveal-id="guide-photo"
          className={`reveal relative aspect-[4/5] w-full overflow-hidden rounded-2xl sm:aspect-[3/4] ${
            isRevealed("guide-photo") ? "is-visible" : ""
          }`}
        >
          <Image
            src="/images/guide-portrait.jpg"
            alt="Your guide standing on a ridge in the Himalayas, snow-capped peaks behind"
            fill
            quality={85}
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover object-[38%_45%] sm:object-[42%_40%]"
          />
        </div>

        <div
          data-reveal-id="guide-text"
          className={`reveal ${isRevealed("guide-text") ? "is-visible" : ""}`}
          style={{ transitionDelay: "100ms" }}
        >
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Meet your guide
          </h2>
          <p className="mt-4 max-w-md text-[var(--foreground)]/70">
            Every trek is led in person, not handed off to a stranger at
            basecamp. Years on these ridgelines mean knowing which passes
            hold snow into June, where the weather turns, and when to push on
            or make camp.
          </p>
          <p className="mt-4 max-w-md text-[var(--foreground)]/70">
            You get one point of contact from the first message to the final
            descent.
          </p>
        </div>
      </div>
    </section>
  );
}

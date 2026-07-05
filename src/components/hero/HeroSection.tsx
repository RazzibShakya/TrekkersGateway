import { useScrollParallax } from "@/hooks/useScrollParallax";
import { ParallaxPhoto } from "./ParallaxPhoto";
import { SkyLayer } from "./SkyLayer";
import { HeroContent } from "./HeroContent";

/**
 * Full-viewport hero: Ken-Burns photo + parallax sky, both driven by
 * `useScrollParallax`, a legibility scrim, and the hero copy/CTA.
 */
export function HeroSection() {
  const { containerRef, photoRef, skyRef } = useScrollParallax();

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-black"
    >
      <ParallaxPhoto wrapRef={photoRef} />

      {/* Legibility scrim */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/55 dark:from-black/60 dark:via-black/20 dark:to-black/65"
      />

      <SkyLayer wrapRef={skyRef} />

      <HeroContent />
    </section>
  );
}

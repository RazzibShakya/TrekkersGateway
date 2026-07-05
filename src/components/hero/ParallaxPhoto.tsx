import Image from "next/image";
import type { RefObject } from "react";

interface ParallaxPhotoProps {
  wrapRef: RefObject<HTMLDivElement | null>;
}

/**
 * The hero photo: a slow, continuous Ken-Burns idle zoom (`animate-ken-burns`,
 * see globals.css) on the image itself, plus a scroll-linked scale/pan
 * applied imperatively to `wrapRef` by `useScrollParallax`. The two compose
 * because they're separate transforms on separate elements (image vs. its
 * wrapper), so the idle drift and the scroll push never fight each other.
 *
 * object-position shifts per breakpoint: on portrait/mobile screens
 * object-fit:cover crops the sides (full height shown), so we bias toward
 * the hiker+peak cluster on the left third of the photo; on landscape/desktop
 * screens the full width is always shown (only top/bottom get cropped), so
 * position drifts back toward center.
 */
export function ParallaxPhoto({ wrapRef }: ParallaxPhotoProps) {
  return (
    <div ref={wrapRef} className="absolute inset-0">
      <Image
        src="/images/hero-mountain-2.jpg"
        alt="A hiker standing before a sunlit snow-capped Himalayan peak"
        fill
        priority
        quality={85}
        sizes="100vw"
        className="animate-ken-burns object-cover object-[27%_42%] sm:object-[33%_40%] lg:object-[50%_38%]"
      />
    </div>
  );
}

import { useEffect, useRef } from "react";

interface ScrollParallaxRefs {
  /** Element whose height defines the 0→1 scroll progress of the effect. */
  containerRef: React.RefObject<HTMLElement | null>;
  /** Layer that scales/pans (Ken-Burns push) as the container scrolls past. */
  photoRef: React.RefObject<HTMLDivElement | null>;
  /** Layer that drifts vertically at a slower rate (parallax sky). */
  skyRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Drives a scroll-linked camera push (photo scale/pan) and a slower
 * parallax drift (sky layer), smoothed with a lerp toward the raw scroll
 * position rather than coupling 1:1 — this gives the motion inertia/weight
 * instead of snapping to the scroll value every frame.
 *
 * No-ops (never starts the rAF loop) when the user prefers reduced motion.
 */
export function useScrollParallax(): ScrollParallaxRefs {
  const containerRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let smoothedY = window.scrollY;

    const tick = () => {
      smoothedY += (window.scrollY - smoothedY) * 0.07;
      const containerHeight =
        containerRef.current?.offsetHeight ?? window.innerHeight;
      const progress = Math.min(smoothedY / containerHeight, 1);

      if (photoRef.current) {
        const scale = 1 + progress * 0.14;
        const shift = progress * -5;
        photoRef.current.style.transform = `scale(${scale}) translateY(${shift}%)`;
      }
      if (skyRef.current) {
        skyRef.current.style.transform = `translate3d(0, ${smoothedY * 0.06}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    if (!reduceMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return { containerRef, photoRef, skyRef };
}

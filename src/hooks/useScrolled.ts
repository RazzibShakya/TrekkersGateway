import { useEffect, useState } from "react";

/**
 * True once the page has scrolled past `threshold` pixels. Used to switch
 * the fixed nav bar from a transparent hero overlay to a solid bar —
 * a discrete state change, not an animated value, so no rAF/lerp needed.
 */
export function useScrolled(threshold = 8): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

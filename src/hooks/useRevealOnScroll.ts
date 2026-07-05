import { useEffect, useRef, useState } from "react";

interface RevealOnScroll<T extends HTMLElement> {
  /** Attach to the ancestor that wraps every `data-reveal-id` element. */
  containerRef: React.RefObject<T | null>;
  /** Whether the element registered under `id` has been revealed yet. */
  isRevealed: (id: string) => boolean;
}

/**
 * Watches every `[data-reveal-id]` descendant of `containerRef` and marks
 * it revealed (permanently — each element is unobserved once revealed)
 * the first time it crosses `threshold` into the viewport. Scoped per
 * container so unrelated sections don't share reveal state or observers.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLElement>(
  threshold = 0.2
): RevealOnScroll<T> {
  const containerRef = useRef<T>(null);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.revealId;
            if (id) {
              setRevealed((prev) => new Set(prev).add(id));
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold }
    );

    container
      .querySelectorAll("[data-reveal-id]")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [threshold]);

  const isRevealed = (id: string) => revealed.has(id);

  return { containerRef, isRevealed };
}

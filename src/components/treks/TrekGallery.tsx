import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface TrekGalleryProps {
  images: { src: string; alt: string }[];
}

/**
 * Photo gallery grid with hover zoom and a click-to-enlarge lightbox. The
 * lightbox is deliberately minimal — fade/scale-in on open, closes on
 * Escape or backdrop click — rather than a full carousel with keyboard
 * arrow-key navigation or focus trapping, which wasn't worth the added
 * complexity for a single-image "view larger" use case.
 *
 * Note: the current catalogue reuses one source photo per trek, so entries
 * may repeat visually — each still carries its own distinct, accurate alt text.
 */
export function TrekGallery({ images }: TrekGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected = selectedIndex !== null ? images[selectedIndex] : null;

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {images.map((image, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setSelectedIndex(i)}
            aria-label={`View larger photo: ${image.alt}`}
            className="group relative aspect-square w-full overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5f85] dark:focus-visible:ring-[#8fa3d8]"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              quality={80}
              sizes="(min-width: 640px) 25vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
            />
          </button>
        ))}
      </div>

      {selected &&
        createPortal(
          // Rendered into document.body via a portal rather than inline:
          // trek-detail sections wrap their content in the sitewide
          // `.reveal` class, which leaves `transform: translateY(0)`
          // applied permanently once revealed — that establishes a new
          // containing block for any `position: fixed` descendant, which
          // would otherwise pin this overlay to the section instead of
          // the viewport. Portaling to `body` sidesteps that entirely.
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selected.alt}
            onClick={() => setSelectedIndex(null)}
            className="animate-lightbox-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-6"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setSelectedIndex(null)}
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-150 hover:bg-white/20"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <div
              onClick={(event) => event.stopPropagation()}
              className="animate-lightbox-scale-in relative aspect-[4/3] w-full max-w-3xl"
            >
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                quality={90}
                sizes="90vw"
                className="rounded-xl object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

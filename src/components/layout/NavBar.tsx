import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useScrolled } from "@/hooks/useScrolled";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/treks", label: "Treks" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** True if `pathname` is this link's route, or a nested route beneath it (e.g. /treks/[slug]). */
function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Sticky top nav, shared across every page. On the homepage it starts as a
 * transparent overlay on the hero photo (so the hero reads as full-bleed)
 * and crossfades to a solid bar once the user scrolls past it; on every
 * other page it's solid from the start since there's no photo behind it.
 */
export function NavBar() {
  const router = useRouter();
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);

  const isHome = router.pathname === "/";
  const transparent = isHome && !scrolled && !open;

  // Sliding active-link indicator: measured against the DOM rather than
  // driven by a shared-layout-animation library, since this is a Pages
  // Router site with no such primitive installed. Recomputed on route
  // change and on resize so it tracks the active link's real position.
  const linksContainerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    function measure() {
      const container = linksContainerRef.current;
      const activeHref = NAV_LINKS.find((link) => isActive(router.pathname, link.href))?.href;
      const activeEl = activeHref ? linkRefs.current.get(activeHref) : undefined;
      if (!container || !activeEl) {
        setIndicator(null);
        return;
      }
      const containerRect = container.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      setIndicator({ left: activeRect.left - containerRect.left, width: activeRect.width });
    }

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [router.pathname]);

  // Close the mobile menu on route change and lock body scroll while it's open.
  useEffect(() => {
    const handleRouteChange = () => setOpen(false);
    router.events.on("routeChangeStart", handleRouteChange);
    return () => router.events.off("routeChangeStart", handleRouteChange);
  }, [router.events]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        transparent
          ? "bg-transparent"
          : "border-b border-[var(--foreground)]/10 bg-[var(--background)]/90 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-12">
        <Link
          href="/"
          className={`text-lg font-semibold tracking-tight transition-colors duration-300 ${
            transparent ? "text-white drop-shadow-md" : "text-[var(--foreground)]"
          }`}
        >
          Trekkers Gateway
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 sm:flex">
          <div ref={linksContainerRef} className="relative flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                ref={(el) => {
                  if (el) linkRefs.current.set(link.href, el);
                  else linkRefs.current.delete(link.href);
                }}
                aria-current={isActive(router.pathname, link.href) ? "page" : undefined}
                className={`text-sm font-medium transition-colors duration-300 ${
                  transparent
                    ? "text-white/85 hover:text-white drop-shadow"
                    : "text-[var(--foreground)]/70 hover:text-[var(--foreground)]"
                } ${
                  isActive(router.pathname, link.href)
                    ? transparent
                      ? "text-white"
                      : "text-[var(--foreground)]"
                    : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
            {/* Shared indicator that slides/resizes between links on
                navigation instead of a fresh underline appearing under
                each active link. Width transitions on an absolutely-
                positioned 1px bar (out of document flow, so it can't
                trigger sibling reflow) — a deliberate, scoped exception
                to transform-only animation for this one element. */}
            <span
              aria-hidden
              className={`pointer-events-none absolute -bottom-1.5 h-px transition-[transform,width,opacity,background-color] duration-300 ease-out motion-reduce:transition-none ${
                transparent ? "bg-white" : "bg-[#4a5f85] dark:bg-[#8fa3d8]"
              } ${indicator ? "opacity-100" : "opacity-0"}`}
              style={{
                width: indicator ? `${indicator.width}px` : "0px",
                transform: `translateX(${indicator?.left ?? 0}px)`,
              }}
            />
          </div>
          <Link
            href="/treks"
            className={`inline-flex h-10 items-center justify-center rounded-full px-5 text-sm font-medium transition-transform duration-200 hover:scale-105 ${
              transparent
                ? "bg-white text-[#1a2440] hover:bg-white/90"
                : "bg-[#4a5f85] text-white hover:bg-[#3d4f70] dark:bg-[#8fa3d8] dark:text-[#0a0a0a] dark:hover:bg-[#a1b4e0]"
            }`}
          >
            Explore Treks
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((prev) => !prev)}
          className="relative z-10 flex h-10 w-10 items-center justify-center sm:hidden"
        >
          <span
            aria-hidden
            className={`absolute h-[1.5px] w-5 rounded-full transition-transform duration-300 motion-reduce:transition-none ${
              transparent ? "bg-white" : "bg-[var(--foreground)]"
            } ${open ? "translate-y-0 rotate-45" : "-translate-y-1.5"}`}
          />
          <span
            aria-hidden
            className={`absolute h-[1.5px] w-5 rounded-full transition-opacity duration-200 motion-reduce:transition-none ${
              transparent ? "bg-white" : "bg-[var(--foreground)]"
            } ${open ? "opacity-0" : "opacity-100"}`}
          />
          <span
            aria-hidden
            className={`absolute h-[1.5px] w-5 rounded-full transition-transform duration-300 motion-reduce:transition-none ${
              transparent ? "bg-white" : "bg-[var(--foreground)]"
            } ${open ? "translate-y-0 -rotate-45" : "translate-y-1.5"}`}
          />
        </button>
      </nav>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`absolute inset-x-0 top-16 origin-top border-b border-[var(--foreground)]/10 bg-[var(--background)] shadow-lg transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none sm:hidden ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              tabIndex={open ? 0 : -1}
              aria-current={isActive(router.pathname, link.href) ? "page" : undefined}
              className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors duration-150 ${
                isActive(router.pathname, link.href)
                  ? "bg-[#4a5f85]/10 text-[#4a5f85] dark:bg-[#8fa3d8]/10 dark:text-[#8fa3d8]"
                  : "text-[var(--foreground)]/80 hover:bg-[var(--foreground)]/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/treks"
            tabIndex={open ? 0 : -1}
            className="mt-2 inline-flex h-11 items-center justify-center rounded-full bg-[#4a5f85] px-5 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.02] dark:bg-[#8fa3d8] dark:text-[#0a0a0a]"
          >
            Explore Treks
          </Link>
        </div>
      </div>
    </header>
  );
}

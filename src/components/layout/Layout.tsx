import { useState, type ReactNode } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { NavBar } from "./NavBar";
import { Footer } from "./Footer";

const SITE_URL = "https://www.trekkersgateway.com";

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Trekkers Gateway",
  url: SITE_URL,
  logo: `${SITE_URL}/images/hero-mountain-2.jpg`,
  description:
    "Guided treks and custom mountain itineraries, led by expert local guides across the world's classic trekking regions.",
};

interface LayoutProps {
  children: ReactNode;
}

/**
 * Plays the `page-transition` settle-in once per mount, then drops the
 * class. This matters beyond tidiness: the animation's end keyframe sets
 * `transform: translateY(0)`, and a non-`none` transform on an ancestor
 * establishes a new containing block for any `position: fixed` descendant
 * (e.g. the trek gallery lightbox) — pinning it to this div instead of the
 * viewport. Removing the class once the animation finishes releases that
 * containing block back to normal.
 */
function PageTransition({ children }: { children: ReactNode }) {
  const [isAnimating, setIsAnimating] = useState(true);

  return (
    <div
      className={isAnimating ? "page-transition" : undefined}
      onAnimationEnd={() => setIsAnimating(false)}
    >
      {children}
    </div>
  );
}

/**
 * Sitewide chrome: nav + footer around every page, plus the one-time
 * Organization JSON-LD. The hero on `/` is designed full-bleed under the
 * fixed nav, so only inner pages get top padding to clear it.
 */
export function Layout({ children }: LayoutProps) {
  const router = useRouter();
  const isHome = router.pathname === "/";

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
      </Head>

      <NavBar />
      <main className={isHome ? undefined : "pt-16"}>
        {/* Keyed on the full path so every navigation — including between
            two instances of the same dynamic route, e.g. /treks/[slug] to
            /treks/[slug] — remounts this wrapper and replays the settle-in,
            instead of silently no-op'ing because React reuses the same
            page component instance. */}
        <PageTransition key={router.asPath}>{children}</PageTransition>
      </main>
      <Footer />
    </>
  );
}

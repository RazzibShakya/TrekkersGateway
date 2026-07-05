import Head from "next/head";

const SITE_NAME = "Trekkers Gateway";
const SITE_URL = "https://www.trekkersgateway.com";
const DEFAULT_OG_IMAGE = "/images/hero-mountain-2.jpg";

interface SeoProps {
  title: string;
  description: string;
  /** e.g. "/treks/annapurna-circuit" — used to build the canonical + og:url. */
  canonicalPath: string;
  /** Path or absolute URL. Defaults to the site's hero photo. */
  ogImage?: string;
  /** Set true on private/utility pages (booking form, confirmation) that shouldn't be indexed. */
  noindex?: boolean;
}

/**
 * Per-page SEO: unique title/description, canonical link, Open Graph and
 * Twitter card tags. Every page renders this once with its own copy so
 * there's no boilerplate duplicated across pages.
 */
export function Seo({ title, description, canonicalPath, ogImage = DEFAULT_OG_IMAGE, noindex = false }: SeoProps) {
  const url = `${SITE_URL}${canonicalPath}`;
  const image = ogImage.startsWith("http") ? ogImage : `${SITE_URL}${ogImage}`;
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Head>
  );
}

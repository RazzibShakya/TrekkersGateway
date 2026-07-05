import type { GetServerSideProps } from "next";
import { treks } from "@/data/treks";

const SITE_URL = "https://www.trekkersgateway.com";

const STATIC_PATHS = ["/", "/treks", "/about", "/contact"];

function buildSitemap(): string {
  const paths = [...STATIC_PATHS, ...treks.map((trek) => `/treks/${trek.slug}`)];

  const urlEntries = paths
    .map((path) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n  </url>`)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
}

/** Generates /sitemap.xml server-side on every request from the current trek catalogue. */
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "text/xml");
  res.write(buildSitemap());
  res.end();

  return { props: {} };
};

// The response is fully written in getServerSideProps above; this component
// never actually renders.
export default function Sitemap(): null {
  return null;
}

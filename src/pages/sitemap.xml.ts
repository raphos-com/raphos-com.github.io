import type { APIRoute } from 'astro';

// The sitemap plugin writes sitemap-index.xml and sitemap-0.xml (every page, on
// each build). This serves the same index at the conventional /sitemap.xml.
export const GET: APIRoute = ({ site }) => {
  const loc = new URL('sitemap-0.xml', site).href;
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${loc}</loc></sitemap></sitemapindex>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};

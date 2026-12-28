// Base path the site is served under: "/" at the root of raphos.com. Kept
// configurable in case the site is ever served under a subpath.
// import.meta.env.BASE_URL may or may not carry a trailing slash depending on
// config, so we normalise when joining.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Prefix an internal, root-absolute path (e.g. "/work") with the deploy base so
 * links resolve correctly under a project subpath. External (http:, mailto:,
 * tel:), protocol-relative (//) and in-page hash (#) links pass through unchanged.
 * Page paths get a trailing slash, the address GitHub Pages serves them at
 * (without it, it redirects); file paths such as "/favicon.svg" do not.
 */
export function withBase(path: string): string {
  if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path;
  const [, page, suffix] = path.match(/^\/?([^?#]*)(.*)$/)!;
  const isPage = page !== '' && !page.endsWith('/') && !/\.[^/]+$/.test(page);
  return `${BASE}/${page}${isPage ? '/' : ''}${suffix}`;
}

// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site deployed to GitHub Pages and served at the root of the custom
// domain raphos.com (a CNAME file in public/ pins the domain). This repo is the
// account's user site (raphos-com.github.io), so other repos' Pages project
// sites appear under the same domain, e.g. raphos.com/lean-mechanics/ is served
// by the lean-mechanics repo. Don't create pages that clash with those paths.
// `site` + `base` make Astro emit correct asset URLs, canonical/OG tags and the sitemap.
export default defineConfig({
  site: 'https://raphos.com',
  base: '/',
  output: 'static',
  trailingSlash: 'ignore',
  // Static redirects. In static output Astro emits a small meta-refresh HTML
  // page for each entry, which works on GitHub Pages (no server needed).
  redirects: {
    '/synera': '/work/synera/',
    // Research moved out of Work to its own tab (Dec 2026).
    '/work/research': '/research/',
    '/work/research/lean-mechanics': '/research/lean-mechanics/',
    '/work/research/reciprocal-systems-homogenization': '/research/reciprocal-systems-homogenization/',
    '/work/research/scuola-normale-roof': '/research/scuola-normale-roof/',
    '/work/research/quad-gridshell-stress-curvature': '/research/quad-gridshell-stress-curvature/',
    '/work/research/steel-connections-ml': '/research/steel-connections-ml/',
    '/work/research/tall-building-wind-response': '/research/tall-building-wind-response/',
    '/work/research/tall-building-aeroelastic': '/research/tall-building-aeroelastic/',
  },
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});

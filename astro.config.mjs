// @ts-check
import { defineConfig } from 'astro/config';

// JURIS International umbrella site (jurisreferendum.org).
// Static output only: pre-rendered HTML/CSS served from Cloudflare Pages.
export default defineConfig({
  site: 'https://jurisreferendum.org',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // Keep all CSS in external files so a strict Content-Security-Policy
    // (style-src 'self') works without 'unsafe-inline'.
    inlineStylesheets: 'never',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'gd', 'ga', 'cy', 'kw', 'gv', 'br', 'eu', 'ca', 'fr', 'oc', 'es', 'gl', 'it', 'tr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});

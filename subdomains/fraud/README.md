# fraud.juris.earth — Remedy to Fraud via Authentic Trial by Jury (DRAFT)

Draft for review. Not deployed, not pushed.

Static, zero-JavaScript site that follows the `subdomains/arms` and `subdomains/trust` design
(same header, JURIS Regions dropdown, civic palette, footer and security `_headers`, including
`script-src 'none'`). It is split into sections so no page is one long scroll:

| Route | File | Content |
|---|---|---|
| `/` | `site/index.html` | Overview & Remedy: Seed of Life emblem, core thesis, section cards, every era, healing |
| `/dictionary/` | `site/dictionary/index.html` | Maxim Dictionary: all 45 verified entries in a compact fixed-height panel, filterable by theme and source (CSS `:has()` radio filters, no JS) |
| `/graves-digest/` | `site/graves-digest/index.html` | Frederick Graves (2005) complete digest (section 2.6) |
| `/abundance/` | `site/abundance/index.html` | Natural Law Abundance: scarcity vs abundance, tomato-seed analogy, zero-JS calculator, everyday examples |
| `/remedy/` | `site/remedy/index.html` | Trust Law & Trial by Jury Remedy, diagrams, practical path, related hubs |
| `/sources/` | `site/sources/index.html` | Sources and reference index |
| 404 | `site/404.html` | Not found |

Plain-language companion on the main site: `juris.earth/fraud/` (`src/pages/fraud.astro`).

## Hosting plan: Workers Static Assets

`wrangler.jsonc` in this folder configures an assets-only Worker named `juris-fraud` with the
custom domain `fraud.juris.earth`. Workers Static Assets is planned instead of a Pages project
because Cloudflare Pages Free reached its 20-project cap.

The dictionary search box is intentionally not script-driven: the site keeps the estate-wide
`script-src 'none'` policy. Theme and source filters work without JavaScript, and text search uses
the browser's Find command.

Regenerate from `/workspace/juris-fraud.md` with the generator kept outside the repo
(`/workspace/juris-fraud-site-build/gen_part4.py`).

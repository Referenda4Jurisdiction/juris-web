# cannabis.juris.earth — Cannabis, Human Rights & the Law (DRAFT)

Draft for Sukh's review. **Not deployed, not pushed, no DNS changes.** Do not publish live until Sukh explicitly approves.

Static, zero-JavaScript site that follows the `subdomains/trust` and `subdomains/arms` design: same header,
JURIS Regions dropdown (JURIS Internatural + 18 numbered regions), civic palette (navy #0A2240, ivory #f8f7f4
matching the live hubs, muted gold #B08D57), serif headings, footer, and security `_headers`
(CSP with `script-src 'none'`, HSTS preload). The emblem, divider, seal and pentagon SVGs are copied unchanged
from `subdomains/trust/site/assets/`. It adds the regional-style `lang-switch` pill bar for all 18 languages,
with `hreflang` alternates and `dir="rtl"` for Arabic and Hebrew.

| Route | File | Content |
|---|---|---|
| `/` | `site/index.html` | Complete English edition: introduction, THE REPORT (Kenn & Joanna d'Oudney), Historic Records, Economic & Statutory Drivers of Prohibition (Section 5A, with Verification & Source Notes), Law & Constitutional Remedy, Sources |
| `/gd/` … `/pa/` | `site/<code>/index.html` | 17 native-tongue routes: honest "edition in preparation" note linking to the full English draft, pending native-speaker review |
| 404 | `site/404.html` | Not found |

Every page carries a visible "DRAFT for review" banner and `<meta name="robots" content="noindex, nofollow">`;
remove both only when Sukh approves publication.

## Hosting plan: Workers Static Assets

`wrangler.jsonc` configures an assets-only Worker named `juris-cannabis` with the custom domain
`cannabis.juris.earth`. Generated from `/workspace/juris-cannabis.md` by the generator kept outside the repo
(`/workspace/juris-cannabis-site-build/generate.py`).

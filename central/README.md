# Central JURIS materials

All central JURIS materials live on the umbrella domain, **juris.earth**, with the central hubs served on the umbrella site and planned central subdomains:

| Hub | Subdomain / URL | Live path in this site | Source page |
|---|---|---|---|
| JURIS Internatural home | `juris.earth` | `/` | `src/pages/index.astro` |
| Authentic Trial by Jury | `juris.earth/trial-by-jury/` | `/trial-by-jury/` | `src/pages/trial-by-jury.astro` |
| Courts of Conscience | `courts.juris.earth` (planned) | `/courts-of-conscience/` | `src/pages/courts-of-conscience.astro` |
| Legal library | `legal.juris.earth` (planned) | `/legal/` | `src/pages/legal.astro` |
| Archive | `archive.juris.earth` (planned) | `/archive/` | `src/pages/archive.astro` |
| Trust & governance | `juris.earth/trust-governance/` | `/trust-governance/` | `src/pages/trust-governance.astro` |

## Natural-region chapters (default interim subdomains & optional independent domains)

As the **default interim solution**, each of the fifteen natural-region chapters is given a dedicated free subdomain on `juris.earth` (`<nation>.juris.earth`, e.g. `alba.juris.earth`, `england.juris.earth`, `eire.juris.earth`, `cymru.juris.earth`) that redirects (`302`) to `https://juris.earth/<slug>/`.

Regional nation chapters are **not** centrally controlled. Their self-contained handover packages are kept separable in [`../nations/`](../nations/README.md) so each can be handed over directly to the local teams, chiefs, or people running their own jurisdiction — and any chapter remains completely free to register and connect its own independent domain (such as `juris.scot`, `juris.cymru`, `juris.irish`, `juris.eus`, `juris.cat`, `juris.bzh`, `juris.gal`, or any standalone domain of its choosing) whenever it wishes.

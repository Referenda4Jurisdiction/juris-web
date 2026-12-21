# JURIS Celtiberians (incl. Galicia) — handover package

- **Chapter:** JURIS Celtiberians (incl. Galicia) (canonical order 13 of 15)
- **Listed domain / path:** `juris.gal / jurisreferendum.org/celtiberians`
- **Regional domain:** `juris.gal`
- **Umbrella path:** `https://jurisreferendum.org/celtiberians/`
- **Languages:** English, Spanish (Español), Galician (Galego)

## What is in this folder

| Path | Purpose |
|---|---|
| `chapter.json` | Chapter configuration: names, domains, languages, charter, handover settings. |
| `content/` | Summons text per language (Markdown). English starter plus a placeholder for each native language. |
| `site/` | A complete standalone static site (HTML + CSS + SVG assets + security headers). No build step required. |

## Handover

This folder is self-contained and does not import anything from the umbrella site.

1. Copy this folder into a new repository, for example `juris-celtiberians`, owned by the regional team.
2. In the regional team's own Cloudflare account, create a Pages project (for example `juris-celtiberians`) with no build command and output directory `site`.
3. Attach `juris.gal` as the custom domain once the regional team controls that domain.
4. On the umbrella domain, `jurisreferendum.org/celtiberians/` can then link to, or redirect to, the regional site.

Nothing is registered, purchased, or transferred without explicit confirmation from the people responsible.

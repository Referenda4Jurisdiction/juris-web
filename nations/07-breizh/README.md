# JURIS Breizh (Brittany) — handover package

- **Chapter:** JURIS Breizh (Brittany) (canonical order 07 of 15)
- **Listed domain / path:** `juris.bzh`
- **Regional domain:** `juris.bzh`
- **Umbrella path:** `https://jurisreferendum.org/breizh/`
- **Languages:** English, Breton (Brezhoneg)

## What is in this folder

| Path | Purpose |
|---|---|
| `chapter.json` | Chapter configuration: names, domains, languages, charter, handover settings. |
| `content/` | Summons text per language (Markdown). English starter plus a placeholder for each native language. |
| `site/` | A complete standalone static site (HTML + CSS + SVG assets + security headers). No build step required. |

## Handover

This folder is self-contained and does not import anything from the umbrella site.

1. Copy this folder into a new repository, for example `juris-breizh`, owned by the regional team.
2. In the regional team's own Cloudflare account, create a Pages project (for example `juris-breizh`) with no build command and output directory `site`.
3. Attach `juris.bzh` as the custom domain once the regional team controls that domain.
4. On the umbrella domain, `jurisreferendum.org/breizh/` can then link to, or redirect to, the regional site.

Nothing is registered, purchased, or transferred without explicit confirmation from the people responsible.

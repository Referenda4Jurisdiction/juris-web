# JURIS Alba (Scotland) — handover package

- **Chapter:** JURIS Alba (Scotland) (canonical order 01 of 15)
- **Listed domain / path:** `juris.scot`
- **Regional domain:** `juris.scot`
- **Umbrella path:** `https://jurisreferendum.org/alba/`
- **Languages:** English, Scottish Gaelic (Gàidhlig)

## What is in this folder

| Path | Purpose |
|---|---|
| `chapter.json` | Chapter configuration: names, domains, languages, charter, handover settings. |
| `content/` | Summons text per language (Markdown). English starter plus a placeholder for each native language. |
| `site/` | A complete standalone static site (HTML + CSS + SVG assets + security headers). No build step required. |

## Handover

This folder is self-contained and does not import anything from the umbrella site.

1. Copy this folder into a new repository, for example `juris-alba`, owned by the regional team.
2. In the regional team's own Cloudflare account, create a Pages project (for example `juris-alba`) with no build command and output directory `site`.
3. Attach `juris.scot` as the custom domain once the regional team controls that domain.
4. On the umbrella domain, `jurisreferendum.org/alba/` can then link to, or redirect to, the regional site.

Nothing is registered, purchased, or transferred without explicit confirmation from the people responsible.

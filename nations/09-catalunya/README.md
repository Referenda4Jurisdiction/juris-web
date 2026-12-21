# JURIS Catalunya & València — handover package

- **Chapter:** JURIS Catalunya & València (canonical order 09 of 15)
- **Listed domain / path:** `juris.cat`
- **Regional domain:** `juris.cat`
- **Umbrella path:** `https://jurisreferendum.org/catalunya/`
- **Languages:** English, Catalan (Català)

## What is in this folder

| Path | Purpose |
|---|---|
| `chapter.json` | Chapter configuration: names, domains, languages, charter, handover settings. |
| `content/` | Summons text per language (Markdown). English starter plus a placeholder for each native language. |
| `site/` | A complete standalone static site (HTML + CSS + SVG assets + security headers). No build step required. |

## Handover

This folder is self-contained and does not import anything from the umbrella site.

1. Copy this folder into a new repository, for example `juris-catalunya`, owned by the regional team.
2. In the regional team's own Cloudflare account, create a Pages project (for example `juris-catalunya`) with no build command and output directory `site`.
3. Attach `juris.cat` as the custom domain once the regional team controls that domain.
4. On the umbrella domain, `jurisreferendum.org/catalunya/` can then link to, or redirect to, the regional site.

Nothing is registered, purchased, or transferred without explicit confirmation from the people responsible.

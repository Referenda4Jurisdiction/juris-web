# JURIS Picts — handover package

- **Chapter:** JURIS Picts (canonical order 10 of 15)
- **Listed domain / path:** `jurisreferendum.org/picts`
- **Regional domain:** none listed — served at `https://jurisreferendum.org/picts/`
- **Umbrella path:** `https://jurisreferendum.org/picts/`
- **Languages:** English (Pictish has no surviving written language)

## What is in this folder

| Path | Purpose |
|---|---|
| `chapter.json` | Chapter configuration: names, domains, languages, charter, handover settings. |
| `content/` | Summons text per language (Markdown). English starter plus a placeholder for each native language. |
| `site/` | A complete standalone static site (HTML + CSS + SVG assets + security headers). No build step required. |

## Handover

This folder is self-contained and does not import anything from the umbrella site.

1. Copy this folder into a new repository, for example `juris-picts`, owned by the regional team.
2. In the regional team's own Cloudflare account, create a Pages project (for example `juris-picts`) with no build command and output directory `site`.
3. Attach the regional domain chosen by the chapter, if any.
4. On the umbrella domain, `jurisreferendum.org/picts/` can then link to, or redirect to, the regional site.

Nothing is registered, purchased, or transferred without explicit confirmation from the people responsible.

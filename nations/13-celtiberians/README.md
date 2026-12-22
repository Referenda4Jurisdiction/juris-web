# JURIS Celtiberians (incl. Galicia) — handover package

- **Chapter:** JURIS Celtiberians (incl. Galicia) (canonical order 13 of 17 & counting)
- **Default interim address:** `celtiberians.juris.earth` (302 redirect to `https://juris.earth/celtiberians/`)
- **Umbrella path:** `https://juris.earth/celtiberians/`
- **Optional independent domain:** `juris.gal` (or any standalone domain the local chapter chooses to register)
- **Languages:** English, Spanish (Español), Galician (Galego)

## What is in this folder

| Path | Purpose |
|---|---|
| `chapter.json` | Chapter configuration: names, default interim subdomain, optional independent domain, languages, charter, handover settings. |
| `content/` | Summons text per language (Markdown). English starter plus a placeholder for each native language. |
| `site/` | A complete standalone static site (HTML + CSS + SVG assets + security headers). No build step required. |

## Handover

By default, `celtiberians.juris.earth` serves as the clean, free interim address for this chapter on `juris.earth`. This folder is self-contained and does not import anything from the umbrella site, so the local people, chiefs, or kin can take over hosting or connect an independent domain whenever they wish:

1. Copy this folder into a new repository, for example `juris-celtiberians`, owned by the regional team.
2. In the regional team's own Cloudflare account, create a Pages project (for example `juris-celtiberians`) with no build command and output directory `site`.
3. Attach `juris.gal` (or any independent domain chosen by the chapter) as the custom domain once the regional team controls it, or keep using `celtiberians.juris.earth` pointed to their Pages project.
4. On the umbrella domain, `celtiberians.juris.earth` and `juris.earth/celtiberians/` can then link to, or redirect to, the regional site.

Nothing is registered, purchased, or transferred without explicit confirmation from the people responsible.

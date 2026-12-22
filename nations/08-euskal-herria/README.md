# JURIS Euskal Herria (Basque Country) — handover package

- **Chapter:** JURIS Euskal Herria (Basque Country) (canonical order 08 of 17 & counting)
- **Default interim address:** `euskal-herria.juris.earth` (302 redirect to `https://juris.earth/euskal-herria/`)
- **Umbrella path:** `https://juris.earth/euskal-herria/`
- **Optional independent domain:** `juris.eus` (or any standalone domain the local chapter chooses to register)
- **Languages:** English, Basque (Euskara)

## What is in this folder

| Path | Purpose |
|---|---|
| `chapter.json` | Chapter configuration: names, default interim subdomain, optional independent domain, languages, charter, handover settings. |
| `content/` | Summons text per language (Markdown). English starter plus a placeholder for each native language. |
| `site/` | A complete standalone static site (HTML + CSS + SVG assets + security headers). No build step required. |

## Handover

By default, `euskal-herria.juris.earth` serves as the clean, free interim address for this chapter on `juris.earth`. This folder is self-contained and does not import anything from the umbrella site, so the local people, chiefs, or kin can take over hosting or connect an independent domain whenever they wish:

1. Copy this folder into a new repository, for example `juris-euskal-herria`, owned by the regional team.
2. In the regional team's own Cloudflare account, create a Pages project (for example `juris-euskal-herria`) with no build command and output directory `site`.
3. Attach `juris.eus` (or any independent domain chosen by the chapter) as the custom domain once the regional team controls it, or keep using `euskal-herria.juris.earth` pointed to their Pages project.
4. On the umbrella domain, `euskal-herria.juris.earth` and `juris.earth/euskal-herria/` can then link to, or redirect to, the regional site.

Nothing is registered, purchased, or transferred without explicit confirmation from the people responsible.

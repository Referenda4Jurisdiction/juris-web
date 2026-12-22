# JURIS Gauls — handover package

- **Chapter:** JURIS Gauls (canonical order 11 of 16 & counting)
- **Default interim address:** `gauls.juris.earth` (302 redirect to `https://juris.earth/gauls/`)
- **Umbrella path:** `https://juris.earth/gauls/`
- **Optional independent domain:** any standalone domain the local chapter chooses to register (optional)
- **Languages:** English, French (Français)

## What is in this folder

| Path | Purpose |
|---|---|
| `chapter.json` | Chapter configuration: names, default interim subdomain, optional independent domain, languages, charter, handover settings. |
| `content/` | Summons text per language (Markdown). English starter plus a placeholder for each native language. |
| `site/` | A complete standalone static site (HTML + CSS + SVG assets + security headers). No build step required. |

## Handover

By default, `gauls.juris.earth` serves as the clean, free interim address for this chapter on `juris.earth`. This folder is self-contained and does not import anything from the umbrella site, so the local people, chiefs, or kin can take over hosting or connect an independent domain whenever they wish:

1. Copy this folder into a new repository, for example `juris-gauls`, owned by the regional team.
2. In the regional team's own Cloudflare account, create a Pages project (for example `juris-gauls`) with no build command and output directory `site`.
3. Attach any independent domain chosen by the chapter as a custom domain, or point `gauls.juris.earth` to the regional team's Pages project.
4. On the umbrella domain, `gauls.juris.earth` and `juris.earth/gauls/` can then link to, or redirect to, the regional site.

Nothing is registered, purchased, or transferred without explicit confirmation from the people responsible.

# JURIS Catalunya & València — standalone regional package

- **Chapter:** JURIS Catalunya & València (canonical order 09 of 17 & counting)
- **Standalone regional seat:** `https://catalunya.juris.earth/` (deploys `site/` directly — no longer a 302 redirect)
- **Umbrella Tier 1 lead:** `https://juris.earth/catalunya/` (with `/catalonia` and `/catalonia/` 301 aliases)
- **Optional independent domain:** `juris.cat` (or any standalone domain the local chapter chooses to register)
- **Languages:** English, Catalan (Català)

## What is in this folder

| Path | Purpose |
|---|---|
| `chapter.json` | Chapter configuration: names, standalone regional seat, optional independent domain, languages, founding charter, handover settings. |
| `content/` | Regional summons text per language (Markdown). |
| `site/` | Complete self-contained standalone static site for `https://catalunya.juris.earth/` (HTML + CSS + SVG assets + hardened security headers). No build step required. |

## Architecture & Handover

This folder follows the JURIS two-tier publication architecture (matching `16-theholyland/` and `17-panjab/`):

- **Tier 1 (`https://juris.earth/catalunya/`):** Executive Case & Claim Lead analysing the 1 October 2017 Catalan independence referendum (*1-O*), the verified Panjab international-observer solidarity link, and Catalunya's Six Core Tenets of Self-Determination, linking directly to `https://catalunya.juris.earth/`.
- **Tier 2 (`https://catalunya.juris.earth/`):** Self-contained standalone site hosting the full Catalunya Regional Case, 1-O analysis, cross-regional solidarity with Panjab (`https://panjab.juris.earth/`), and formal Court of Conscience Jurisdictional Claim & Notice of Adjudication.

The folder is fully separable and can be copied into its own GitHub repository (`juris-catalunya`) and deployed to its own Cloudflare Pages project (`juris-catalunya`, output directory `site`) under the regional team's own account whenever they wish.

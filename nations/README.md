# Nation handover packages

Each folder is a self-contained chapter package that can be handed over to the local teams, chiefs, or people running their own jurisdiction, and deployed as its own GitHub repository and Cloudflare Pages project.

| Folder | Chapter | Domain / path |
|---|---|---|
| `01-alba/` | JURIS Alba (Scotland) | `juris.scot` |
| `02-england/` | JURIS England | `jurisreferendum.org/england` |
| `03-eire/` | JURIS Éire (Ireland) | `juris.irish` |
| `04-cymru/` | JURIS Cymru (Wales) | `juris.cymru` |
| `05-kernow/` | JURIS Kernow (Cornwall) | `jurisreferendum.org/kernow` |
| `06-mannin/` | JURIS Ellan Vannin (Isle of Man) | `jurisreferendum.org/mannin` |
| `07-breizh/` | JURIS Breizh (Brittany) | `juris.bzh` |
| `08-euskal-herria/` | JURIS Euskal Herria (Basque Country) | `juris.eus` |
| `09-catalunya/` | JURIS Catalunya & València | `juris.cat` |
| `10-picts/` | JURIS Picts | `jurisreferendum.org/picts` |
| `11-gauls/` | JURIS Gauls | `jurisreferendum.org/gauls` |
| `12-occitania/` | JURIS Occitània (Cathars) | `jurisreferendum.org/occitania` |
| `13-celtiberians/` | JURIS Celtiberians (incl. Galicia) | `juris.gal / jurisreferendum.org/celtiberians` |
| `14-lepontii/` | JURIS Lepontii | `jurisreferendum.org/lepontii` |
| `15-galatians/` | JURIS Galatians | `jurisreferendum.org/galatians` |

Regenerate after editing `src/data/nations.ts`: `node scripts/generate-nation-packages.mjs`.

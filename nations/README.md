# Nation handover packages

As the **default interim solution**, all seventeen JURIS Region chapters (& counting) are reached via free subdomains on `juris.earth` (`<nation>.juris.earth`, redirecting cleanly via `302` to `https://juris.earth/<slug>/`). Each folder below is also a self-contained chapter package that can be handed over to the local teams, chiefs, or people running their own jurisdiction — and any chapter is completely free to register and connect its own independent domain whenever it wishes.

| Folder | Chapter | Default interim address | Optional independent domain |
|---|---|---|---|
| `01-alba/` | JURIS Alba (Scotland) | `alba.juris.earth` | `juris.scot` (optional) |
| `02-england/` | JURIS England | `england.juris.earth` | Any chosen by chapter |
| `03-eire/` | JURIS Éire (Ireland) | `eire.juris.earth` | `juris.irish` (optional) |
| `04-cymru/` | JURIS Cymru (Wales) | `cymru.juris.earth` | `juris.cymru` (optional) |
| `05-kernow/` | JURIS Kernow (Cornwall) | `kernow.juris.earth` | Any chosen by chapter |
| `06-mannin/` | JURIS Ellan Vannin (Isle of Man) | `mannin.juris.earth` | Any chosen by chapter |
| `07-breizh/` | JURIS Breizh (Brittany) | `breizh.juris.earth` | `juris.bzh` (optional) |
| `08-euskal-herria/` | JURIS Euskal Herria (Basque Country) | `euskal-herria.juris.earth` | `juris.eus` (optional) |
| `09-catalunya/` | JURIS Catalunya & València | `catalunya.juris.earth` (standalone Tier 2) | `juris.cat` (optional) |
| `10-picts/` | JURIS Picts | `picts.juris.earth` | Any chosen by chapter |
| `11-gauls/` | JURIS Gauls | `gauls.juris.earth` | Any chosen by chapter |
| `12-occitania/` | JURIS Occitània (Cathars) | `occitania.juris.earth` | Any chosen by chapter |
| `13-celtiberians/` | JURIS Celtiberians (incl. Galicia) | `celtiberians.juris.earth` | `juris.gal` (optional) |
| `14-lepontii/` | JURIS Lepontii | `lepontii.juris.earth` | Any chosen by chapter |
| `15-galatians/` | JURIS Galatians | `galatians.juris.earth` | Any chosen by chapter |
| `16-theholyland/` | The Holy Land | `holyland.juris.earth` | Any chosen by chapter |
| `17-panjab/` | JURIS Panjab | `panjab.juris.earth` | Any chosen by chapter |

Regenerate after editing `src/data/nations.ts`: `node scripts/generate-nation-packages.mjs`.

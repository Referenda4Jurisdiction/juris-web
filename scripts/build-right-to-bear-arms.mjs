#!/usr/bin/env node
/**
 * Build the master arms.juris.earth standalone site (subdomains/arms/site/),
 * all 6 regional /right-to-bear-arms/ pages, 3 native-language editions
 * (Alba gd, Cymru cy, Éire ga), and 9 regional homepage summary cards.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { installPolishGuard } from './subdomain-mobile-polish.mjs';

installPolishGuard();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(__dirname, '..');

const ALL_REGIONS_NAV = [
  { num: '01', name: 'Alba (Scotland)', url: 'https://alba.juris.earth/', slug: 'alba' },
  { num: '02', name: 'England', url: 'https://england.juris.earth/', slug: 'england' },
  { num: '03', name: 'Éire (Ireland)', url: 'https://eire.juris.earth/', slug: 'eire' },
  { num: '04', name: 'Cymru (Wales)', url: 'https://cymru.juris.earth/', slug: 'cymru' },
  { num: '05', name: 'Kernow (Cornwall)', url: 'https://kernow.juris.earth/', slug: 'kernow' },
  { num: '06', name: 'Ellan Vannin (Isle of Man)', url: 'https://mannin.juris.earth/', slug: 'mannin' },
  { num: '07', name: 'Breizh (Brittany)', url: 'https://breizh.juris.earth/', slug: 'breizh' },
  { num: '08', name: 'Euskal Herria (Basque Country)', url: 'https://euskal-herria.juris.earth/', slug: 'euskal-herria' },
  { num: '09', name: 'Catalunya & València', url: 'https://catalunya.juris.earth/', slug: 'catalunya' },
  { num: '10', name: 'Picts', url: 'https://picts.juris.earth/', slug: 'picts' },
  { num: '11', name: 'Gauls', url: 'https://gauls.juris.earth/', slug: 'gauls' },
  { num: '12', name: 'Occitània (Cathars)', url: 'https://occitania.juris.earth/', slug: 'occitania' },
  { num: '13', name: 'Celtiberians (incl. Galicia)', url: 'https://celtiberians.juris.earth/', slug: 'celtiberians' },
  { num: '14', name: 'Lepontii', url: 'https://lepontii.juris.earth/', slug: 'lepontii' },
  { num: '15', name: 'Galatians', url: 'https://galatians.juris.earth/', slug: 'galatians' },
  { num: '16', name: 'The Holy Land', url: 'https://holyland.juris.earth/', slug: 'holyland' },
  { num: '17', name: 'Panjab', url: 'https://panjab.juris.earth/', slug: 'panjab' },
  { num: '18', name: 'Texas', url: 'https://texas.juris.earth/', slug: 'texas' },
];

const ARMS_CHAPTERS = [
  { name: 'JURIS England', sub: 'england.juris.earth', url: 'https://england.juris.earth/right-to-bear-arms/', desc: 'From King Ine\u2019s fyrd and Alfred\u2019s burhs to the Assize of Arms, Magna Carta, and the yeoman longbow.' },
  { name: 'JURIS Alba (Scotland)', sub: 'alba.juris.earth', url: 'https://alba.juris.earth/right-to-bear-arms/', desc: 'The wapinschaw, the Declaration of Arbroath (1320), the Claim of Right (1689), and Highland disarmament.' },
  { name: 'JURIS Cymru (Wales)', sub: 'cymru.juris.earth', url: 'https://cymru.juris.earth/right-to-bear-arms/', desc: 'Cyfraith Hywel, the bows of Gwent, and the ancestral duty of the free Welsh.' },
  { name: 'JURIS na hÉireann (Ireland)', sub: 'eire.juris.earth', url: 'https://eire.juris.earth/right-to-bear-arms/', desc: 'Brehon Law (Fénechas), the 1317 Remonstrance, the Irish Volunteers of 1782, and 1916.' },
  { name: 'JURIS Holy Land', sub: 'holyland.juris.earth', url: 'https://holyland.juris.earth/right-to-bear-arms/', desc: 'Lawful defence across the Torah, Gospel, and Qur\u2019an on one shared land.' },
  { name: 'JURIS Panjab', sub: 'panjab.juris.earth', url: 'https://panjab.juris.earth/right-to-bear-arms/', desc: 'Miri-Piri, the Sant-Sipahi (Saint-Soldier), Akal Takht, and sovereign Khalsa discipline.' },
  { name: 'JURIS Texas', sub: 'texas.juris.earth', url: 'https://texas.juris.earth/right-to-bear-arms/', desc: 'From English Common Law and 1776 to Gonzales ("Come and Take It"), the 1836 Republic of Texas (§14), and Cockrum v. State (1859).' },
];

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeEditorialText(md) {
  return md
    .replace(/Jurisdictional Unity Referendum/g, "Jurors' United Referendum")
    .replace(/Jurisdictional Unity Referenda/g, "Jurors' United Referenda")
    .replace(/Learning & History Archive/g, 'Historic Records Archive')
    .replace(/Learning &amp; History Archive/g, 'Historic Records Archive')
    .replace(/Learn Your History/g, 'Historic Records')
    .replace(/https:\/\/juris\.earth\/right-to-bear-arms\/?/g, 'https://arms.juris.earth/')
    .replace(/\]\(\/trial-by-jury\/\)/g, '](https://juris.earth/trial-by-jury/)')
    .replace(/\[([^\]]+)\]\(\/private-trust-law\/\)/g, '$1')
    .replace(/\]\(\/trust-governance\/\)/g, '](https://juris.earth/trust-governance/)')
    .replace(/\]\(\/courts-of-conscience\/\)/g, '](https://juris.earth/courts-of-conscience/)')
    .replace(/\]\(\/(?:legal|commonlaw)\/\)/g, '](https://juris.earth/commonlaw/)')
    .replace(/\]\(\/contact\/\)/g, '](https://juris.earth/contact/)')
    .replace(/\]\(\/reading-and-watchlist\/\)/g, '](https://juris.earth/archive/)');
}

function renderInline(text) {
  let out = escapeHtml(text);
  // Inline code
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  // Markdown links [label](url)
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    const cleanUrl = url.replace(/&amp;/g, '&');
    return '<a href="' + cleanUrl + '">' + label + '</a>';
  });
  // Bold + italic ***text***
  out = out.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  // Bold **text**
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Italic *text*
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return out;
}

function slugifyHeading(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'section';
}

function markdownToHtml(md) {
  const lines = normalizeEditorialText(md).split(/\r?\n/);
  const blocks = [];
  let i = 0;
  const usedIds = new Set();
  const makeId = (text) => {
    let base = slugifyHeading(text);
    let id = base;
    let n = 2;
    while (usedIds.has(id)) id = base + '-' + n++;
    usedIds.add(id);
    return id;
  };

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    if (/^---+$/.test(line)) {
      blocks.push('<hr class="arms-rule" />');
      i++;
      continue;
    }
    const hMatch = line.match(/^(#{1,4})\s+(.*)$/);
    if (hMatch) {
      const level = Math.min(4, Math.max(2, hMatch[1].length));
      const text = hMatch[2].trim();
      const id = makeId(text);
      blocks.push('<h' + level + ' id="' + id + '">' + renderInline(text) + '</h' + level + '>');
      i++;
      continue;
    }
    // Table
    if (line.startsWith('|') && i + 1 < lines.length && /^\|?[\s:-]+\|/.test(lines[i + 1].trim())) {
      const headerCells = line.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      i += 2; // skip header & separator
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        rows.push(cells);
        i++;
      }
      const thead = '<thead><tr>' + headerCells.map((c) => '<th>' + renderInline(c) + '</th>').join('') + '</tr></thead>';
      const tbody = '<tbody>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + renderInline(c) + '</td>').join('') + '</tr>').join('') + '</tbody>';
      blocks.push('<div class="arms-table-wrap"><table class="arms-table">' + thead + tbody + '</table></div>');
      continue;
    }
    // Blockquote
    if (line.startsWith('>')) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push('<blockquote class="arms-quote"><p>' + renderInline(qLines.join(' ')) + '</p></blockquote>');
      continue;
    }
    // Unordered list
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      blocks.push('<ul class="arms-list">' + items.map((it) => '<li>' + renderInline(it) + '</li>').join('') + '</ul>');
      continue;
    }
    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push('<ol class="arms-list">' + items.map((it) => '<li>' + renderInline(it) + '</li>').join('') + '</ol>');
      continue;
    }
    // Paragraph
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4})\s+/.test(lines[i].trim()) &&
      !/^---+$/.test(lines[i].trim()) &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('>') &&
      !(lines[i].trim().startsWith('|') && i + 1 < lines.length && /^\|?[\s:-]+\|/.test(lines[i + 1].trim()))
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    blocks.push('<p>' + renderInline(pLines.join(' ')) + '</p>');
  }

  return blocks.join('\n');
}

function buildRegionNavList(currentSlug) {
  return ALL_REGIONS_NAV.map((r) => {
    const cls = r.slug === currentSlug ? ' class="is-current" aria-current="page"' : '';
    return '              <li><a href="' + r.url + '"' + cls + '><span class="region-nav-num">' + r.num + '</span><span>' + r.name + '</span></a></li>';
  }).join('\n');
}

function buildThreeLawsFooterNav(currentLaw = 'arms') {
  const isArms = currentLaw === 'arms';
  const isTrust = currentLaw === 'trust';
  return [
    '        <nav class="footer-laws" aria-label="The Three Main Laws under One Common Law">',
    '          <p class="footer-laws-label">The Three Main Laws</p>',
    '          <ul class="footer-laws-list">',
    '            <li><a href="https://juris.earth/commonlaw/">One Common Law</a></li>',
    '            <li><a href="https://juris.earth/trial-by-jury/">Authentic Trial by Jury</a></li>',
    '            <li><a href="https://arms.juris.earth/"' + (isArms ? ' aria-current="page"' : '') + '>The Right to Bear Arms</a></li>',
    '            <li><a href="https://trust.juris.earth/"' + (isTrust ? ' aria-current="page"' : '') + '>Private Trust Law</a></li>',
    '          </ul>',
    '        </nav>',
  ].join('\n');
}

const SHARED_ARMS_CSS = `
/* === RIGHT TO BEAR ARMS STYLES === */
.arms-summary-card {
  margin: 2.25rem 0;
  padding: 1.75rem 2rem;
  background: var(--navy);
  color: #e6e2d8;
  border-top: 3px solid var(--gold);
  border-bottom: 1px solid var(--gold);
  border-left: 1px solid rgba(176, 141, 87, 0.35);
  border-right: 1px solid rgba(176, 141, 87, 0.35);
}
.arms-summary-eyebrow {
  margin: 0 0 0.45rem;
  font-size: 0.78rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold-soft, #d4b680);
  font-weight: 700;
}
.arms-summary-card h2 {
  margin: 0 0 0.75rem;
  font-family: var(--serif);
  font-weight: 400;
  font-size: 1.55rem;
  line-height: 1.25;
  color: #ffffff;
}
.arms-summary-card p {
  margin: 0 0 0.9rem;
  color: #e6e2d8;
  max-width: 68ch;
}
.arms-summary-card ul {
  margin: 0 0 1.1rem;
  padding-left: 1.25rem;
  color: #e6e2d8;
  max-width: 68ch;
}
.arms-summary-card li { margin: 0.35rem 0; }
.arms-summary-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1rem;
  margin-top: 1.1rem;
}
.arms-btn {
  display: inline-block;
  padding: 0.65rem 1.25rem;
  font-size: 0.92rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid var(--gold);
  background: var(--gold);
  color: var(--navy);
}
.arms-btn:hover,
.arms-btn:focus-visible {
  background: #c4a16a;
  color: var(--navy);
}
.arms-btn-ghost {
  display: inline-block;
  padding: 0.65rem 1.25rem;
  font-size: 0.92rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid rgba(176, 141, 87, 0.75);
  background: transparent;
  color: #f1ede4;
}
.arms-btn-ghost:hover,
.arms-btn-ghost:focus-visible {
  background: rgba(176, 141, 87, 0.18);
  color: #ffffff;
}
.arms-breadcrumb {
  margin: 0 0 1rem;
  font-size: 0.85rem;
  color: var(--muted, #55606e);
}
.arms-breadcrumb a {
  color: var(--navy);
  text-decoration: none;
  border-bottom: 1px solid rgba(176, 141, 87, 0.55);
}
.arms-breadcrumb a:hover { border-bottom-color: var(--navy); }
.arms-breadcrumb span { margin: 0 0.4rem; color: var(--gold); }
.arms-upward-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem 1.25rem;
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(176, 141, 87, 0.35);
  font-size: 0.9rem;
}
.arms-upward-bar a {
  color: var(--navy);
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1px solid var(--gold);
}
.arms-upward-bar a:hover { color: var(--gold); }
.arms-article {
  max-width: 74ch;
}
.arms-article h2 {
  margin-top: 2.4rem;
  margin-bottom: 0.85rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(176, 141, 87, 0.35);
  font-family: var(--serif);
  color: var(--navy);
}
.arms-article h2:first-child {
  margin-top: 0;
  padding-top: 0;
  border-top: 0;
}
.arms-article h3 {
  margin-top: 1.6rem;
  margin-bottom: 0.5rem;
  font-family: var(--serif);
  color: var(--navy);
}
.arms-article p { margin: 0 0 1rem; line-height: 1.72; }
.arms-list { margin: 0.5rem 0 1.25rem; padding-left: 1.4rem; }
.arms-list li { margin: 0.45rem 0; line-height: 1.65; }
.arms-rule {
  border: 0;
  border-top: 1px solid rgba(176, 141, 87, 0.45);
  margin: 2rem 0;
}
.arms-quote {
  margin: 1.5rem 0;
  padding: 1rem 1.35rem;
  border-left: 3px solid var(--gold);
  background: rgba(176, 141, 87, 0.08);
  font-family: var(--serif);
  font-style: italic;
}
.arms-quote p { margin: 0; }
.arms-table-wrap {
  overflow-x: auto;
  margin: 1.25rem 0 1.75rem;
}
.arms-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.92rem;
}
.arms-table th,
.arms-table td {
  text-align: left;
  padding: 0.65rem 0.8rem;
  border: 1px solid rgba(10, 34, 64, 0.16);
  vertical-align: top;
}
.arms-table th {
  background: var(--navy);
  color: #f8f7f4;
  font-family: var(--serif);
  font-weight: 400;
}
.arms-table tbody tr:nth-child(even) {
  background: rgba(10, 34, 64, 0.03);
}
.arms-regions-section {
  margin-top: 2.75rem;
  padding-top: 2rem;
  border-top: 2px solid var(--gold);
}
.arms-regions-grid {
  list-style: none;
  margin: 1.25rem 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
.arms-regions-grid a {
  display: block;
  height: 100%;
  padding: 1.15rem 1.25rem;
  background: #ffffff;
  border: 1px solid rgba(10, 34, 64, 0.16);
  border-top: 3px solid var(--gold);
  text-decoration: none;
  color: var(--ink, #1b2430);
}
.arms-regions-grid a:hover,
.arms-regions-grid a:focus-visible {
  border-color: var(--navy);
  background: #fdfcf9;
}
.arms-regions-grid strong {
  display: block;
  font-family: var(--serif);
  font-size: 1.1rem;
  color: var(--navy);
  margin-bottom: 0.35rem;
}
.arms-regions-grid .arms-region-domain {
  display: block;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 700;
  margin-bottom: 0.45rem;
}
.arms-regions-grid span {
  display: block;
  font-size: 0.9rem;
  line-height: 1.5;
}
.footer-laws {
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(176, 141, 87, 0.45);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem 1.5rem;
}
.footer-laws-label {
  margin: 0;
  font-size: 0.78rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold-soft, #d4b680);
  font-weight: 700;
}
.footer-laws-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.35rem;
}
.footer-laws-list a {
  color: #f1ede4;
  text-decoration: none;
  border-bottom: 1px solid rgba(176, 141, 87, 0.45);
  font-family: var(--serif);
}
.footer-laws-list a:hover {
  color: var(--gold-soft, #d4b680);
  border-bottom-color: var(--gold-soft, #d4b680);
}
@media (max-width: 900px) {
  .arms-regions-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 640px) {
  .arms-regions-grid { grid-template-columns: 1fr; }
  .arms-summary-card { padding: 1.35rem 1.25rem; }
}
`;

function appendSharedArmsCss(cssFilePath) {
  let css = fs.readFileSync(cssFilePath, 'utf8');
  const marker = '/* === RIGHT TO BEAR ARMS STYLES === */';
  const idx = css.indexOf(marker);
  if (idx !== -1) {
    css = css.slice(0, idx).trimEnd() + '\n';
  }
  fs.writeFileSync(cssFilePath, css.trimEnd() + '\n' + SHARED_ARMS_CSS.trim() + '\n', 'utf8');
}

// =========================================================================
// 1. BUILD MASTER subdomains/arms/site/
// =========================================================================
function buildMasterArmsSite() {
  const armsDir = path.join(REPO, 'subdomains/arms/site');
  const armsAssets = path.join(armsDir, 'assets');
  fs.mkdirSync(armsAssets, { recursive: true });

  // Copy shared base stylesheet, _headers, SVGs from nations/02-england/site/
  const baseSite = path.join(REPO, 'nations/02-england/site');
  fs.copyFileSync(path.join(baseSite, '_headers'), path.join(armsDir, '_headers'));
  fs.copyFileSync(path.join(baseSite, 'styles.css'), path.join(armsDir, 'styles.css'));
  appendSharedArmsCss(path.join(armsDir, 'styles.css'));
  fs.copyFileSync(path.join(baseSite, 'favicon.svg'), path.join(armsDir, 'favicon.svg'));
  for (const svg of ['juris-emblem.svg', 'juris-pentagon.svg', 'juris-archive-seal.svg', 'juris-divider.svg']) {
    fs.copyFileSync(path.join(baseSite, 'assets', svg), path.join(armsAssets, svg));
  }

  // Extract Part I from /workspace/juris-right-to-bear-arms.md
  const masterMd = fs.readFileSync('/workspace/juris-right-to-bear-arms.md', 'utf8');
  const p1Start = masterMd.indexOf('## PART I');
  const opt1Start = masterMd.indexOf('## APPROVED SITE PLACEMENT ARCHITECTURE');
  if (p1Start === -1 || opt1Start === -1) throw new Error('Could not locate Part I in master markdown');
  let part1Raw = masterMd.slice(p1Start, opt1Start);
  // Strip heading + eyebrow + H1 + lead (we render those in the stately page-head)
  const h2Why = part1Raw.indexOf('## Why the Body Requires a Law of Its Own');
  if (h2Why === -1) throw new Error('Could not find Why heading in Part I');
  let part1BodyMd = part1Raw.slice(h2Why).replace(/---\s*---\s*$/, '').trim();
  // Replace the final single-line regional list with a cleaner lead-in since we render the 6-region cards right below
  part1BodyMd = part1BodyMd.replace(
    /^- \*\*JURIS England\*\*.*$/m,
    ''
  ).trim();

  const bodyHtml = markdownToHtml(part1BodyMd);

  const regionalCardsHtml = [
    '<section class="arms-regions-section" aria-labelledby="regional-arms-heading">',
    '  <p class="eyebrow">Regional Chapters · Seven Living Traditions</p>',
    '  <h2 id="regional-arms-heading">Explore the Right to Bear Arms in Your JURIS Region</h2>',
    '  <ul class="arms-regions-grid">',
    ...ARMS_CHAPTERS.map((c) =>
      '    <li><a href="' + c.url + '"><span class="arms-region-domain">' + c.sub + '</span><strong>' + c.name + '</strong><span>' + c.desc + '</span></a></li>'
    ),
    '  </ul>',
    '</section>',
  ].join('\n');

  const ogImg = 'https://arms.juris.earth/assets/og-arms.png';
  const ogAlt = "JURIS — The Right to Bear Arms: The Law That Protects the Body (arms.juris.earth)";
  const desc = "The Right to Bear Arms is Pillar II of the Three Main Laws under One Common Law — the timeless Natural Law that protects the living body, home, and kin, standing alongside Authentic Trial by Jury and Private Trust Law.";

  const indexHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>The Right to Bear Arms: The Law That Protects the Body · JURIS</title>
  <meta name="description" content="${desc}" />
  <meta name="theme-color" content="#0A2240" />
  <meta name="color-scheme" content="light" />
  <link rel="canonical" href="https://arms.juris.earth/" />
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="JURIS — Jurors' United Referenda of Indigenous Sovereigns" />
  <meta property="og:title" content="The Right to Bear Arms: The Law That Protects the Body · JURIS" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:url" content="https://arms.juris.earth/" />
  <meta property="og:locale" content="en_GB" />
  <meta property="og:image" content="${ogImg}" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${ogAlt}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="The Right to Bear Arms: The Law That Protects the Body · JURIS" />
  <meta name="twitter:description" content="${desc}" />
  <meta name="twitter:image" content="${ogImg}" />
  <meta name="twitter:image:alt" content="${ogAlt}" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="header-brand" href="/" aria-label="JURIS — The Right to Bear Arms home">
        <img src="/assets/juris-emblem.svg" width="44" height="44" alt="" />
        <span class="header-wordmark"><span class="header-wordmark-name">JURIS &mdash; Right to Bear Arms</span><span class="header-wordmark-sub">JURIS Internatural · The Three Main Laws · Pillar II</span></span>
      </a>
      <div class="header-controls">
        <details class="region-nav">
          <summary class="region-nav-trigger">JURIS Regions <span class="region-nav-caret" aria-hidden="true">&#9662;</span></summary>
          <nav class="region-nav-panel" aria-label="JURIS Regions">
            <a class="region-nav-home" href="https://juris.earth/">JURIS Internatural (juris.earth)</a>
            <span class="region-nav-divider" role="separator"></span>
            <ol class="region-nav-list">
${buildRegionNavList('')}
            </ol>
          </nav>
        </details>
      </div>
    </div>
  </header>
  <nav class="primary-nav" aria-label="Primary sections">
    <ul class="nav-list">
      <li><a href="https://juris.earth/">JURIS Home</a></li>
      <li><a href="https://juris.earth/trial-by-jury/">Trial by Jury</a></li>
      <li><a href="#why-the-body-requires-a-law-of-its-own">Why the Body</a></li>
      <li><a href="#a-universal-law-across-temporal-and-spiritual-history">Global Lineage</a></li>
      <li><a href="#regional-arms-heading">Regional Chapters</a></li>
      <li><a href="https://arms.juris.earth/" aria-current="page">Right to Bear Arms</a></li>
      <li><a href="https://trust.juris.earth/">Private Trust Law</a></li>
    </ul>
  </nav>
  <header class="page-head">
    <div class="wrap">
      <p class="eyebrow">JURIS Internatural · The Three Main Laws · Pillar II</p>
      <h1>The Right to Bear Arms: The Law That Protects the Body</h1>
      <p class="lead">Every living man and woman enters this earth endowed with three divine gifts: mind, body, and property. Authentic Trial by Jury guards the mind and conscience through lawful judgement; Private Trust Law guards property and the fruits of honest labour; and the Right to Bear Arms is the timeless Natural Law that protects the body, the hearth, and the physical realm.</p>
      <p>No parliament invented this right, no monarch bestowed it as a favour, and no court possesses lawful authority to extinguish it. Before statutes existed, before standing armies were raised, and before any crown claimed a monopoly over force, the right of a living soul to defend life, kin, and home against unlawful violence stood as the first physical guarantee of liberty.</p>
      <div class="arms-upward-bar">
        <a href="https://juris.earth/">&larr; Return to JURIS Internatural (juris.earth)</a>
        <a href="https://juris.earth/trial-by-jury/">Authentic Trial by Jury &rarr;</a>
        <a href="https://trust.juris.earth/">Private Trust Law (trust.juris.earth) &rarr;</a>
      </div>
    </div>
  </header>
  <main id="main">
    <div class="wrap page-body">
      <article class="arms-article">
${bodyHtml}
      </article>
${regionalCardsHtml}
    </div>
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <p class="footer-heading">JURIS &mdash; The Right to Bear Arms</p>
          <p>Dedicated master seat of Pillar II under One Common Law for JURIS Internatural &mdash; Jurors&rsquo; United Referenda of Indigenous Sovereigns. Open Source &mdash; free to utilise, copy, adapt, and deploy.</p>
        </div>
        <div>
          <p class="footer-heading">JURIS Internatural</p>
          <ul class="footer-links">
            <li><a href="https://juris.earth/">JURIS Home (juris.earth)</a></li>
            <li><a href="https://juris.earth/trial-by-jury/">Authentic Trial by Jury</a></li>
            <li><a href="https://juris.earth/right-to-self-determination/">Right to Self-Determination</a></li>
            <li><a href="https://juris.earth/courts-of-conscience/">Courts of Conscience</a></li>
            <li><a href="https://juris.earth/juris-regions/">All 18 JURIS Regions</a></li>
            <li><a href="https://juris.earth/about/">About JURIS</a></li>
            <li><a href="https://juris.earth/contact/">Contact</a></li>
          </ul>
        </div>
      </div>
${buildThreeLawsFooterNav('arms')}
      <p class="fineprint">JURIS Internatural &middot; Jurors&rsquo; United Referenda of Indigenous Sovereigns &middot; Ownerless Distributed Internatural Trust &middot; Open Source &middot; Sacred Geometry Civic Edition</p>
    </div>
  </footer>
</body>
</html>
`;

  const html404 = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Page Not Found · JURIS — The Right to Bear Arms</title>
  <meta name="description" content="The requested page could not be found on arms.juris.earth. Return to the Right to Bear Arms master estate or JURIS Internatural." />
  <meta name="robots" content="noindex, follow" />
  <meta name="theme-color" content="#0A2240" />
  <meta name="color-scheme" content="light" />
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="JURIS — Jurors' United Referenda of Indigenous Sovereigns" />
  <meta property="og:title" content="Page Not Found · JURIS — The Right to Bear Arms" />
  <meta property="og:description" content="The requested page could not be found on arms.juris.earth." />
  <meta property="og:url" content="https://arms.juris.earth/" />
  <meta property="og:locale" content="en_GB" />
  <meta property="og:image" content="${ogImg}" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${ogAlt}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Page Not Found · JURIS — The Right to Bear Arms" />
  <meta name="twitter:description" content="The requested page could not be found on arms.juris.earth." />
  <meta name="twitter:image" content="${ogImg}" />
  <meta name="twitter:image:alt" content="${ogAlt}" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="header-brand" href="/" aria-label="JURIS — The Right to Bear Arms home">
        <img src="/assets/juris-emblem.svg" width="44" height="44" alt="" />
        <span class="header-wordmark"><span class="header-wordmark-name">JURIS &mdash; Right to Bear Arms</span><span class="header-wordmark-sub">JURIS Internatural · The Three Main Laws · Pillar II</span></span>
      </a>
      <div class="header-controls">
        <details class="region-nav">
          <summary class="region-nav-trigger">JURIS Regions <span class="region-nav-caret" aria-hidden="true">&#9662;</span></summary>
          <nav class="region-nav-panel" aria-label="JURIS Regions">
            <a class="region-nav-home" href="https://juris.earth/">JURIS Internatural (juris.earth)</a>
            <span class="region-nav-divider" role="separator"></span>
            <ol class="region-nav-list">
${buildRegionNavList('')}
            </ol>
          </nav>
        </details>
      </div>
    </div>
  </header>
  <header class="page-head">
    <div class="wrap">
      <p class="eyebrow">HTTP 404 · Page Not Found</p>
      <h1>That page could not be found on arms.juris.earth</h1>
      <p class="lead">Return to the Right to Bear Arms master estate, or visit JURIS Internatural to explore Authentic Trial by Jury and all eighteen regional chapters.</p>
      <div class="arms-upward-bar">
        <a href="/">&larr; The Right to Bear Arms Home</a>
        <a href="https://juris.earth/">JURIS Internatural (juris.earth) &rarr;</a>
        <a href="https://juris.earth/trial-by-jury/">Authentic Trial by Jury &rarr;</a>
      </div>
    </div>
  </header>
  <main id="main"></main>
  <footer class="site-footer">
    <div class="wrap">
${buildThreeLawsFooterNav('arms')}
      <p class="fineprint">JURIS Internatural &middot; Jurors&rsquo; United Referenda of Indigenous Sovereigns &middot; Open Source &middot; Sacred Geometry Civic Edition</p>
    </div>
  </footer>
</body>
</html>
`;

  fs.writeFileSync(path.join(armsDir, 'index.html'), indexHtml, 'utf8');
  fs.writeFileSync(path.join(armsDir, '404.html'), html404, 'utf8');
  console.log('Built master site:', path.join(armsDir, 'index.html'), '& 404.html');
}

// =========================================================================
// 2. REGIONAL CONFIGS (6 English + 3 Native Editions)
// =========================================================================
const REGIONAL_PAGES = [
  {
    folder: '02-england',
    slug: 'england',
    subdomain: 'england.juris.earth',
    ogSlug: 'england',
    lang: 'en',
    locale: 'en_GB',
    outRel: 'right-to-bear-arms/index.html',
    homeRel: 'index.html',
    brandName: 'JURIS England',
    brandSub: 'England · Common Law & Magna Carta',
    draftPath: '/workspace/JURIS/01-JURIS-Nations/02-JURIS-England/Right-to-Bear-Arms-England.md',
    startMarker: '# The Right to Bear Arms in England:',
    endMarker: null,
    pageTitle: 'The Right to Bear Arms in England · JURIS England',
    h1: "The Right to Bear Arms in England: The Freeman's Birthright",
    eyebrow: 'JURIS England · The Three Main Laws · Pillar II',
    description: "The Right to Bear Arms in England — from King Ine's fyrd, Alfred's Doom Book, the Assize of Arms, and Magna Carta to the yeoman longbow, restored under Natural Law and Authentic Trial by Jury.",
    breadcrumbHome: 'JURIS England',
    breadcrumbCurrent: 'Right to Bear Arms',
    homeHref: '/',
    card: {
      eyebrow: 'The Three Main Laws · The Law of the Body',
      title: 'Arms of the Free English: From the Fyrd to the Longbow',
      bodyHtml: '<p>Long before Westminster licensed a single rifle, every free Englishman stood armed in the defence of his kin, his burh and his shire &mdash; from King Ine&rsquo;s <em>fyrd</em> and Alfred&rsquo;s burhs to the Assize of Arms, the Statute of Winchester and the yeoman bowmen of Cr&eacute;cy and Agincourt. The foreign Norman conquest of 1066 and the Crown apparatus that followed turned that duty into a privilege; Natural Law and the ancient Common Law of England never did.</p>',
      ctaLabel: 'Reclaim the Law of the Body &rarr;',
      ctaHref: '/right-to-bear-arms/',
      masterLabel: 'Master Pillar (arms.juris.earth) &rarr;',
    },
  },
  {
    folder: '01-alba',
    slug: 'alba',
    subdomain: 'alba.juris.earth',
    ogSlug: 'alba',
    lang: 'en',
    locale: 'en_GB',
    outRel: 'right-to-bear-arms/index.html',
    homeRel: 'index.html',
    brandName: 'JURIS Alba',
    brandSub: 'Alba (Scotland) · Community of the Realm',
    langSwitch: [
      { label: 'English', href: '/right-to-bear-arms/', active: true },
      { label: 'Gàidhlig', href: '/gd/right-to-bear-arms/', active: false },
    ],
    draftPath: '/workspace/JURIS/01-JURIS-Nations/01-JURIS-Alba-Scotland/Alba-Site-Information-Set/10-Right-to-Bear-Arms-Alba-English.md',
    startMarker: '# The Right to Bear Arms in Alba:',
    endMarker: null,
    pageTitle: 'The Right to Bear Arms in Alba · JURIS Alba',
    h1: 'The Right to Bear Arms in Alba: The Law That Protects the Body',
    eyebrow: 'JURIS Alba · The Three Main Laws · Pillar II',
    description: 'The Right to Bear Arms in Alba — from the wapinschaw, the Declaration of Arbroath (1320), and the Claim of Right (1689) to the Disarming Acts and restoration under Natural Law.',
    breadcrumbHome: 'JURIS Alba',
    breadcrumbCurrent: 'Right to Bear Arms',
    homeHref: '/',
    card: {
      eyebrow: 'The Three Main Laws · Pillar II',
      title: 'The Right to Bear Arms in Alba',
      bodyHtml: '<p>From the <em>wapinschaw</em> of free Scots to the <em>claidheamh-m&ograve;r</em> of the clans, the people of Alba never needed a king&rsquo;s licence to defend life, kin and hearth.</p><ul><li>Scots Parliaments from 1425 required free men to muster in arms at regular <em>wapinschawings</em> for the common defence of the realm.</li><li>The Declaration of Arbroath (1320) and the Claim of Right (1689) place the Community of the Realm above every king, and the Claim of Right condemns the disarming of subjects as contrary to law.</li><li>The post-Union Disarming Acts (1716, 1725) and the Act of Proscription (1746) disarmed the Highlands and opened the way to the Highland Clearances.</li></ul>',
      ctaLabel: 'Read the Right to Bear Arms in Alba &rarr;',
      ctaHref: '/right-to-bear-arms/',
      masterLabel: 'Master Pillar (arms.juris.earth) &rarr;',
    },
  },
  {
    folder: '01-alba',
    slug: 'alba',
    subdomain: 'alba.juris.earth',
    ogSlug: 'alba',
    lang: 'gd',
    locale: 'gd_GB',
    outRel: 'gd/right-to-bear-arms/index.html',
    homeRel: 'gd/index.html',
    brandName: 'JURIS Alba',
    brandSub: 'Alba · Coimhearsnachd na Rìoghachd',
    langSwitch: [
      { label: 'English', href: '/right-to-bear-arms/', active: false },
      { label: 'Gàidhlig', href: '/gd/right-to-bear-arms/', active: true },
    ],
    draftPath: '/workspace/JURIS/01-JURIS-Nations/01-JURIS-Alba-Scotland/Alba-Site-Information-Set/10-Right-to-Bear-Arms-Alba-Scottish-Gaelic.md',
    startMarker: '# Còir Armachd ann an Alba:',
    endMarker: null,
    pageTitle: 'Còir Armachd ann an Alba · JURIS Alba',
    h1: 'Còir Armachd ann an Alba: An Lagh a Dhìonas an Corp',
    eyebrow: 'JURIS Alba · Na Trì Prìomh Laghan · Colbh II',
    description: 'Còir Armachd ann an Alba — bho wapinschaw nan Albannach saora, Litir Bhinn Obar Bhrothaig (1320), agus Tagradh na Còrach (1689) gu ath-stèidheachadh fo Lagh Nàdarra.',
    breadcrumbHome: 'JURIS Alba (Gàidhlig)',
    breadcrumbCurrent: 'Còir Armachd',
    homeHref: '/gd/',
    card: {
      eyebrow: 'Na Trì Prìomh Laghan · Colbh II',
      title: 'Còir Armachd ann an Alba',
      bodyHtml: '<p>Bho <em>wapinschaw</em> nan Albannach saora gu claidheamh-m&ograve;r nam fineachan, cha robh feum aig muinntir Alba a-riamh air cead r&igrave;gh airson beatha, cinneadh agus teallach a dh&igrave;on.</p>',
      ctaLabel: 'Leugh Còir Armachd ann an Alba &rarr;',
      ctaHref: '/gd/right-to-bear-arms/',
      masterLabel: 'Prìomh Cholbh (arms.juris.earth) &rarr;',
    },
  },
  {
    folder: '04-cymru',
    slug: 'cymru',
    subdomain: 'cymru.juris.earth',
    ogSlug: 'cymru',
    lang: 'en',
    locale: 'en_GB',
    outRel: 'right-to-bear-arms/index.html',
    homeRel: 'index.html',
    brandName: 'JURIS Cymru',
    brandSub: 'Cymru (Wales) · Cyfraith Hywel',
    langSwitch: [
      { label: 'English', href: '/right-to-bear-arms/', active: true },
      { label: 'Cymraeg', href: '/cy/right-to-bear-arms/', active: false },
    ],
    draftPath: '/workspace/JURIS/01-JURIS-Nations/04-JURIS-Cymru-Wales/RIGHT-TO-BEAR-ARMS-English.md',
    startMarker: '# The Right to Bear Arms in Cymru:',
    endMarker: '### Sources for verification',
    pageTitle: 'The Right to Bear Arms in Cymru · JURIS Cymru',
    h1: 'The Right to Bear Arms in Cymru: The Law That Protects the Body',
    eyebrow: 'JURIS Cymru · The Three Main Laws · Pillar II',
    description: 'The Right to Bear Arms in Cymru — from the oak-piercing bows of Gwent and Cyfraith Hywel to the restoration of bodily defence under Natural Law and Authentic Trial by Jury.',
    breadcrumbHome: 'JURIS Cymru',
    breadcrumbCurrent: 'Right to Bear Arms',
    homeHref: '/',
    card: {
      eyebrow: 'The Three Main Laws · Pillar II',
      title: 'The Right to Bear Arms — The Law That Protects the Body',
      bodyHtml: '<p>From the oak-piercing bows of Gwent to the Laws of Hywel Dda, the free Welsh never thought it lawful to strip a man of the means to defend his kin and hearth. Discover how that birthright was taken by statute, never by consent &mdash; and how Cymru restores it under Natural Law and Authentic Trial by Jury.</p>',
      ctaLabel: 'Reclaim the Law of the Body &rarr;',
      ctaHref: '/right-to-bear-arms/',
      masterLabel: 'Master Pillar (arms.juris.earth) &rarr;',
    },
  },
  {
    folder: '04-cymru',
    slug: 'cymru',
    subdomain: 'cymru.juris.earth',
    ogSlug: 'cymru',
    lang: 'cy',
    locale: 'cy_GB',
    outRel: 'cy/right-to-bear-arms/index.html',
    homeRel: 'cy/index.html',
    brandName: 'JURIS Cymru',
    brandSub: 'Cymru · Cyfraith Hywel',
    langSwitch: [
      { label: 'English', href: '/right-to-bear-arms/', active: false },
      { label: 'Cymraeg', href: '/cy/right-to-bear-arms/', active: true },
    ],
    draftPath: '/workspace/JURIS/01-JURIS-Nations/04-JURIS-Cymru-Wales/RIGHT-TO-BEAR-ARMS-Welsh.md',
    startMarker: '# Yr Hawl i Ddwyn Arfau yng Nghymru:',
    endMarker: "### Ffynonellau i'w gwirio",
    pageTitle: 'Yr Hawl i Ddwyn Arfau yng Nghymru · JURIS Cymru',
    h1: "Yr Hawl i Ddwyn Arfau yng Nghymru: Y Gyfraith sy'n Gwarchod y Corff",
    eyebrow: 'JURIS Cymru · Y Tair Prif Gyfraith · Colofn II',
    description: "Yr Hawl i Ddwyn Arfau yng Nghymru — o fwâu Gwent a Chyfraith Hywel Dda i adferiad y gyfraith sy'n gwarchod y corff dan Gyfraith Naturiol a Threial Gwirioneddol gan Reithgor.",
    breadcrumbHome: 'JURIS Cymru (Cymraeg)',
    breadcrumbCurrent: 'Yr Hawl i Ddwyn Arfau',
    homeHref: '/cy/',
    card: {
      eyebrow: 'Y Tair Prif Gyfraith · Colofn II',
      title: "Yr Hawl i Ddwyn Arfau — Y Gyfraith sy'n Gwarchod y Corff",
      bodyHtml: "<p>O fw&acirc;u Gwent a drywanai dderw i Gyfraith Hywel Dda, ni chredodd y Cymry rhydd erioed ei bod yn gyfiawn amddifadu dyn o&rsquo;r modd i amddiffyn ei dylwyth a&rsquo;i aelwyd. Darganfyddwch sut y dygwyd y genedigaeth-fraint honno drwy statud, nid drwy gydsyniad &mdash; a sut y mae Cymru&rsquo;n ei hadfer dan Gyfraith Naturiol a Threial Gwirioneddol gan Reithgor.</p>",
      ctaLabel: 'Adennill Cyfraith y Corff &rarr;',
      ctaHref: '/cy/right-to-bear-arms/',
      masterLabel: 'Prif Golofn (arms.juris.earth) &rarr;',
    },
  },
  {
    folder: '03-eire',
    slug: 'eire',
    subdomain: 'eire.juris.earth',
    ogSlug: 'eire',
    lang: 'en',
    locale: 'en_IE',
    outRel: 'right-to-bear-arms/index.html',
    homeRel: 'index.html',
    brandName: 'JURIS na hÉireann',
    brandSub: 'Éire (Ireland) · Brehon Law (Fénechas)',
    langSwitch: [
      { label: 'English', href: '/right-to-bear-arms/', active: true },
      { label: 'Gaeilge', href: '/ga/right-to-bear-arms/', active: false },
    ],
    draftPath: '/workspace/JURIS/01-JURIS-Nations/03-JURIS-Eire-Ireland/RIGHT-TO-BEAR-ARMS-English.md',
    startMarker: '# The Right to Bear Arms: The Law That Protects the Body',
    endMarker: null,
    pageTitle: 'The Right to Bear Arms in Éire · JURIS na hÉireann',
    h1: 'The Right to Bear Arms: The Law That Protects the Body',
    eyebrow: 'JURIS na hÉireann · The Three Main Laws · Pillar II',
    description: 'The Right to Bear Arms in Éire — from ancient Brehon Law (Fénechas), the 1317 Remonstrance, and the Irish Volunteers of 1782 to 1916 and restoration under Natural Law.',
    breadcrumbHome: 'JURIS na hÉireann',
    breadcrumbCurrent: 'Right to Bear Arms',
    homeHref: '/',
    card: {
      eyebrow: 'The Three Main Laws · Pillar II',
      title: 'The Right to Bear Arms — The Law That Protects the Body',
      bodyHtml: '<p>Under ancient Brehon Law (<em>F&eacute;nechas</em>), free men and women of every <em>tuath</em> bore arms to defend hearth, kin, and land without kneeling to a standing foreign army. From the 1317 Remonstrance of the Irish Princes and the Irish Volunteers of 1782 to the 1916 Volunteers and <em>Cumann na mBan</em>, &Eacute;ire&rsquo;s history proves one timeless truth: disarming a people is always the prelude to plunder.</p>',
      ctaLabel: 'Read the Right to Bear Arms in Éire &rarr;',
      ctaHref: '/right-to-bear-arms/',
      masterLabel: 'Master Pillar (arms.juris.earth) &rarr;',
    },
  },
  {
    folder: '03-eire',
    slug: 'eire',
    subdomain: 'eire.juris.earth',
    ogSlug: 'eire',
    lang: 'ga',
    locale: 'ga_IE',
    outRel: 'ga/right-to-bear-arms/index.html',
    homeRel: 'ga/index.html',
    brandName: 'JURIS na hÉireann',
    brandSub: 'Éire · Dlí na mBreithiún (Fénechas)',
    langSwitch: [
      { label: 'English', href: '/right-to-bear-arms/', active: false },
      { label: 'Gaeilge', href: '/ga/right-to-bear-arms/', active: true },
    ],
    draftPath: '/workspace/JURIS/01-JURIS-Nations/03-JURIS-Eire-Ireland/RIGHT-TO-BEAR-ARMS-Irish.md',
    startMarker: '# An Ceart Airm a Iompar: An Dlí a Chosnaíonn an Corp',
    endMarker: null,
    pageTitle: 'An Ceart Airm a Iompar in Éirinn · JURIS na hÉireann',
    h1: 'An Ceart Airm a Iompar: An Dlí a Chosnaíonn an Corp',
    eyebrow: 'JURIS na hÉireann · Na Trí Phríomhdhlí · Colún II',
    description: 'An Ceart Airm a Iompar in Éirinn — faoi Dhlí ársa na mBreithiún (Fénechas), Achainí 1317, Óglaigh na hÉireann 1782, agus 1916 faoin Dlí Nádúrtha.',
    breadcrumbHome: 'JURIS na hÉireann (Gaeilge)',
    breadcrumbCurrent: 'An Ceart Airm a Iompar',
    homeHref: '/ga/',
    card: {
      eyebrow: 'Na Trí Phríomhdhlí · Colún II',
      title: 'An Ceart Airm a Iompar — An Dlí a Chosnaíonn an Corp',
      bodyHtml: '<p>Faoi Dhl&iacute; &aacute;rsa na mBreithi&uacute;n (<em>F&eacute;nechas</em>), d&rsquo;iompair fir agus mn&aacute; saora gach tuaithe airm chun teallach, muintir, agus talamh a chosaint gan l&uacute;badh roimh bhuan-arm choimhth&iacute;och. &Oacute; Achain&iacute; na bPrionsa&iacute; &Eacute;ireannacha in 1317 agus &Oacute;glaigh na h&Eacute;ireann in 1782 go h&Oacute;glaigh 1916 agus <em>Cumann na mBan</em>, crutha&iacute;onn stair na h&Eacute;ireann aon fh&iacute;rinne bhuan amh&aacute;in: is r&eacute;amhr&aacute; don chreach &iacute; d&iacute;-arm&aacute;il an phobail i gc&oacute;na&iacute;.</p>',
      ctaLabel: 'Léigh An Ceart Airm a Iompar &rarr;',
      ctaHref: '/ga/right-to-bear-arms/',
      masterLabel: 'Príomhcholún (arms.juris.earth) &rarr;',
    },
  },
  {
    folder: '16-theholyland',
    slug: 'holyland',
    subdomain: 'holyland.juris.earth',
    ogSlug: 'holyland',
    lang: 'en',
    locale: 'en_GB',
    outRel: 'right-to-bear-arms/index.html',
    homeRel: 'index.html',
    brandName: 'JURIS Holy Land',
    brandSub: 'The Holy Land · Three Jurisdictions on One Shared Land',
    draftPath: '/workspace/holy-land/case/right-to-bear-arms.md',
    startMarker: '# The Right to Bear Arms in the Holy Land',
    endMarker: null,
    pageTitle: 'The Right to Bear Arms in the Holy Land · JURIS Holy Land',
    h1: 'The Right to Bear Arms in the Holy Land',
    eyebrow: 'JURIS Holy Land · The Three Main Laws · Pillar II',
    description: 'The Right to Bear Arms in the Holy Land — lawful defence of life, kin, and houses of worship affirmed across the Torah, the Gospel, and the Qur’an, paired with Authentic Trial by Jury.',
    breadcrumbHome: 'JURIS Holy Land',
    breadcrumbCurrent: 'Right to Bear Arms',
    homeHref: '/',
    card: {
      eyebrow: 'The Three Main Laws · Pillar II',
      title: 'The Right to Bear Arms: Guarding the Body on One Shared Land',
      bodyHtml: '<p>From the shepherd who faced Goliath to the builders of Nehemiah&rsquo;s wall, the Torah, the Gospel and the Qur&rsquo;an all affirm the living soul&rsquo;s right to defend life, kin and the houses of worship of every people. Empires from the Philistines to the British Mandate have disarmed the land&rsquo;s ordinary people while keeping a monopoly of force for themselves. JURIS restores the right as the twin of Authentic Trial by Jury: an armed, peaceful people and twelve equals drawn impartially from the jurisdiction&rsquo;s pool of peers.</p>',
      ctaLabel: 'Read the Right to Bear Arms in the Holy Land &rarr;',
      ctaHref: '/right-to-bear-arms/',
      masterLabel: 'Master Pillar (arms.juris.earth) &rarr;',
    },
  },
  {
    folder: '17-panjab',
    slug: 'panjab',
    subdomain: 'panjab.juris.earth',
    ogSlug: 'panjab',
    lang: 'en',
    locale: 'en_GB',
    outRel: 'right-to-bear-arms/index.html',
    homeRel: 'index.html',
    brandName: 'JURIS Panjab',
    brandSub: 'Panjab · Miri-Piri & Sovereign Law',
    draftPath: '/workspace/JURIS/01-JURIS-Nations/JURIS-Panjab/RIGHT-TO-BEAR-ARMS-PANJAB.md',
    startMarker: '# The Right to Bear Arms: The Law That Protects the Body',
    endMarker: null,
    cleanEditorialHeadings: true,
    pageTitle: 'The Right to Bear Arms in Panjab · JURIS Panjab',
    h1: 'The Right to Bear Arms: The Law That Protects the Body',
    eyebrow: 'JURIS Panjab · JURIS Internatural · The Three Main Laws · Pillar II',
    description: 'The Right to Bear Arms in Panjab — Miri-Piri, the Sant-Sipahi (Saint-Soldier), Guru Hargobind Sahib, Guru Gobind Singh Ji’s Khalsa, and sovereign defence restored under Natural Law.',
    breadcrumbHome: 'JURIS Panjab',
    breadcrumbCurrent: 'Right to Bear Arms',
    homeHref: '/',
    card: {
      eyebrow: 'The Three Main Laws · Pillar II · Miri-Piri (ਮੀਰੀ-ਪੀਰੀ)',
      title: 'The Right to Bear Arms: The Law That Protects the Body',
      bodyHtml: '<p>Every living man and woman enters this world with three inherent gifts: <strong>Mind</strong> (Authentic Trial by Jury), <strong>Body</strong> (The Right to Bear Arms), and <strong>Property</strong> (Private Trust Law). In Panjab, this Natural Law birthright is lived as <em>Miri-Piri</em> and the <em>Sant-Sipahi</em> (Saint-Soldier) &mdash; consecrated from Guru Hargobind Sahib&rsquo;s Akal Takht and Guru Gobind Singh Ji&rsquo;s <em>Khalsa</em> to the sovereign <em>Khalsa Raj</em>, and defended against colonial disarmament since 1849 and the Indian Arms Act of 1878.</p>',
      ctaLabel: 'Read the Panjab Charter of Bodily Defence &rarr;',
      ctaHref: '/right-to-bear-arms/',
      masterLabel: 'Master Pillar (arms.juris.earth) &rarr;',
    },
  },
];

function extractBodyFromDraft(cfg) {
  let raw = fs.readFileSync(cfg.draftPath, 'utf8');
  const startIdx = raw.indexOf(cfg.startMarker);
  if (startIdx === -1) throw new Error('Start marker not found in ' + cfg.draftPath + ': ' + cfg.startMarker);
  let body = raw.slice(startIdx);
  if (cfg.endMarker) {
    const endIdx = body.indexOf(cfg.endMarker);
    if (endIdx !== -1) body = body.slice(0, endIdx);
  }
  // Remove the H1 line (we render H1 in page-head)
  const lines = body.split(/\r?\n/);
  lines.shift();
  body = lines.join('\n').trim();
  // Clean Panjab Section 3 editorial label if present
  if (cfg.cleanEditorialHeadings) {
    body = body
      .replace(/^## SECTION 3 — VERIFIED REFERENCES & GLOSSARY.*$/m, '## Verified References & Glossary')
      .replace(/^### Panjabi \/ Gurmukhi Glossary for Bilingual Publishing$/m, '### Panjabi & Gurmukhi Glossary');
  }
  return body.trim();
}

function buildRegionalArmsPage(cfg) {
  const siteDir = path.join(REPO, 'nations', cfg.folder, 'site');
  const outPath = path.join(siteDir, cfg.outRel);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const bodyMd = extractBodyFromDraft(cfg);
  const bodyHtml = markdownToHtml(bodyMd);

  const canonicalUrl = 'https://' + cfg.subdomain + '/' + cfg.outRel.replace(/index\.html$/, '');
  const ogImageUrl = 'https://' + cfg.subdomain + '/assets/og-' + cfg.ogSlug + '.png';
  const ogAlt = cfg.brandName + ' — ' + cfg.h1;

  const langSwitchHtml = cfg.langSwitch
    ? [
        '        <nav class="lang-switch" aria-label="Language">',
        ...cfg.langSwitch.map((ls) =>
          '          <a href="' + ls.href + '"' + (ls.active ? ' class="is-active" aria-current="page"' : '') + '>' + ls.label + '</a>'
        ),
        '        </nav>',
      ].join('\n')
    : '';

  const html = `<!doctype html>
<html lang="${cfg.lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(cfg.pageTitle)}</title>
  <meta name="description" content="${escapeHtml(cfg.description)}" />
  <meta name="theme-color" content="#0A2240" />
  <meta name="color-scheme" content="light" />
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="JURIS — Jurors' United Referenda of Indigenous Sovereigns" />
  <meta property="og:title" content="${escapeHtml(cfg.pageTitle)}" />
  <meta property="og:description" content="${escapeHtml(cfg.description)}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:locale" content="${cfg.locale}" />
  <meta property="og:image" content="${ogImageUrl}" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${escapeHtml(ogAlt)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(cfg.pageTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(cfg.description)}" />
  <meta name="twitter:image" content="${ogImageUrl}" />
  <meta name="twitter:image:alt" content="${escapeHtml(ogAlt)}" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="header-brand" href="${cfg.homeHref}" aria-label="${escapeHtml(cfg.brandName)} home">
        <img src="/assets/juris-emblem.svg" width="44" height="44" alt="" />
        <span class="header-wordmark"><span class="header-wordmark-name">${escapeHtml(cfg.brandName)}</span><span class="header-wordmark-sub">${escapeHtml(cfg.brandSub)}</span></span>
      </a>
      <div class="header-controls">
        <details class="region-nav">
          <summary class="region-nav-trigger">JURIS Regions <span class="region-nav-caret" aria-hidden="true">&#9662;</span></summary>
          <nav class="region-nav-panel" aria-label="JURIS Regions">
            <a class="region-nav-home" href="https://juris.earth/">JURIS Internatural (juris.earth)</a>
            <span class="region-nav-divider" role="separator"></span>
            <ol class="region-nav-list">
${buildRegionNavList(cfg.slug)}
            </ol>
          </nav>
        </details>
${langSwitchHtml}
      </div>
    </div>
  </header>
  <nav class="primary-nav" aria-label="Primary sections">
    <ul class="nav-list">
      <li><a href="${cfg.homeHref}">${escapeHtml(cfg.breadcrumbHome)}</a></li>
      <li><a href="https://juris.earth/trial-by-jury/">Trial by Jury</a></li>
      <li><a href="${cfg.card.ctaHref}" aria-current="page">${escapeHtml(cfg.breadcrumbCurrent)}</a></li>
      <li><a href="${cfg.homeHref}private-trust-law/">${cfg.lang === 'gd' ? 'Lagh nan Urrasan Prìobhaideach' : cfg.lang === 'cy' ? 'Cyfraith Ymddiriedolaethau Preifat' : cfg.lang === 'ga' ? 'Dlí na nIontaobhas Príobháideach' : 'Private Trust Law'}</a></li>
    </ul>
  </nav>
  <header class="page-head">
    <div class="wrap">
      <nav class="arms-breadcrumb" aria-label="Breadcrumb">
        <a href="${cfg.homeHref}">${escapeHtml(cfg.breadcrumbHome)}</a>
        <span aria-hidden="true">&rarr;</span>
        <strong>${escapeHtml(cfg.breadcrumbCurrent)}</strong>
      </nav>
      <p class="eyebrow">${escapeHtml(cfg.eyebrow)}</p>
      <h1>${escapeHtml(cfg.h1)}</h1>
      <div class="arms-upward-bar">
        <a href="https://arms.juris.earth/">&uarr; Master Pillar: The Right to Bear Arms (arms.juris.earth)</a>
        <a href="${cfg.homeHref}private-trust-law/">Private Trust Law (${escapeHtml(cfg.brandName)}) &rarr;</a>
        <a href="https://trust.juris.earth/">Private Trust Law (trust.juris.earth) &rarr;</a>
        <a href="https://juris.earth/trial-by-jury/">Authentic Trial by Jury (juris.earth) &rarr;</a>
        <a href="${cfg.homeHref}">&larr; ${escapeHtml(cfg.breadcrumbHome)}</a>
      </div>
    </div>
  </header>
  <main id="main">
    <div class="wrap page-body">
      <article class="arms-article">
${bodyHtml}
      </article>
    </div>
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <p class="footer-heading">${escapeHtml(cfg.brandName)}</p>
          <p>Standalone regional seat of JURIS Internatural for ${escapeHtml(cfg.brandName)} &mdash; advancing Natural Law self-determination by Authentic Trial by Jury in Courts of Conscience. Open Source &mdash; free to utilise, copy, adapt, and deploy.</p>
        </div>
        <div>
          <p class="footer-heading">JURIS Internatural</p>
          <ul class="footer-links">
            <li><a href="https://juris.earth/">JURIS Home (juris.earth)</a></li>
            <li><a href="https://arms.juris.earth/">The Right to Bear Arms (arms.juris.earth)</a></li>
            <li><a href="https://juris.earth/trial-by-jury/">Authentic Trial by Jury</a></li>
            <li><a href="https://juris.earth/right-to-self-determination/">Right to Self-Determination</a></li>
            <li><a href="https://juris.earth/courts-of-conscience/">Courts of Conscience</a></li>
            <li><a href="https://trust.juris.earth/">Private Trust Law (trust.juris.earth)</a></li>
            <li><a href="https://juris.earth/juris-regions/">All 18 JURIS Regions</a></li>
            <li><a href="https://juris.earth/about/">About JURIS</a></li>
            <li><a href="https://juris.earth/contact/">Contact</a></li>
          </ul>
        </div>
      </div>
${buildThreeLawsFooterNav('arms')}
      <p class="fineprint">JURIS Internatural &middot; Jurors&rsquo; United Referenda of Indigenous Sovereigns &middot; Ownerless Distributed Internatural Trust &middot; Open Source &middot; Sacred Geometry Civic Edition</p>
    </div>
  </footer>
</body>
</html>
`;

  fs.writeFileSync(outPath, html, 'utf8');
  console.log('Built regional page:', path.relative(REPO, outPath));
}

function injectHomepageSummaryCard(cfg) {
  const siteDir = path.join(REPO, 'nations', cfg.folder, 'site');
  const homePath = path.join(siteDir, cfg.homeRel);
  let html = fs.readFileSync(homePath, 'utf8');

  const startTag = '<!-- ARMS-SUMMARY-CARD:START -->';
  const endTag = '<!-- ARMS-SUMMARY-CARD:END -->';
  const block = [
    startTag,
    '      <section class="arms-summary-card" aria-labelledby="arms-pillar-heading">',
    '        <p class="arms-summary-eyebrow">' + escapeHtml(cfg.card.eyebrow) + '</p>',
    '        <h2 id="arms-pillar-heading">' + escapeHtml(cfg.card.title) + '</h2>',
    '        ' + cfg.card.bodyHtml,
    '        <div class="arms-summary-actions">',
    '          <a class="arms-btn" href="' + cfg.card.ctaHref + '">' + cfg.card.ctaLabel + '</a>',
    '          <a class="arms-btn-ghost" href="https://arms.juris.earth/">' + cfg.card.masterLabel + '</a>',
    '        </div>',
    '      </section>',
    endTag,
  ].join('\n');

  if (html.includes(startTag) && html.includes(endTag)) {
    html = html.replace(new RegExp(startTag + '[\\s\\S]*?' + endTag), block);
  } else {
    // Insert right before the first <section class="section"
    const m = html.match(/<section class="section"/);
    if (!m || m.index === undefined) {
      throw new Error('Could not find insertion point in ' + homePath);
    }
    html = html.slice(0, m.index) + block + '\n      ' + html.slice(m.index);
  }
  fs.writeFileSync(homePath, html, 'utf8');
  console.log('Injected homepage summary card:', path.relative(REPO, homePath));
}

// Run all steps
buildMasterArmsSite();

const uniqueFolders = [...new Set(REGIONAL_PAGES.map((p) => p.folder))];
for (const folder of uniqueFolders) {
  appendSharedArmsCss(path.join(REPO, 'nations', folder, 'site/styles.css'));
}

for (const cfg of REGIONAL_PAGES) {
  buildRegionalArmsPage(cfg);
  injectHomepageSummaryCard(cfg);
}

console.log('All Right to Bear Arms pages and homepage summary cards built successfully.');

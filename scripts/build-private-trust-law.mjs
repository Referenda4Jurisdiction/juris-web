#!/usr/bin/env node
/**
 * Build the master trust.juris.earth standalone site (subdomains/trust/site/),
 * all 6 regional /private-trust-law/ pages, 3 native-language editions
 * (Alba gd, Cymru cy, Éire ga), 9 regional homepage summary cards,
 * and regional top-nav links for Right to Bear Arms & Private Trust Law.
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

const TRUST_CHAPTERS = [
  { name: 'JURIS England', sub: 'england.juris.earth', url: 'https://england.juris.earth/private-trust-law/', desc: 'Medieval uses, Magna Carta, the Charter of the Forest, classical English Equity, Knight v Knight, Milroy v Lord, and Form RX1.' },
  { name: 'JURIS Alba (Scotland)', sub: 'alba.juris.earth', url: 'https://alba.juris.earth/private-trust-law/', desc: 'Dùthchas kin-stewardship, Scots law separate patrimony, the Declaration of Arbroath (1320), and the Claim of Right (1689).' },
  { name: 'JURIS Cymru (Wales)', sub: 'cymru.juris.earth', url: 'https://cymru.juris.earth/private-trust-law/', desc: 'Cyfraith Hywel, the gwely and gafael kindred holding, restorative law, and the Private Express Trust.' },
  { name: 'JURIS na hÉireann (Ireland)', sub: 'eire.juris.earth', url: 'https://eire.juris.earth/private-trust-law/', desc: 'Brehon Law (Fénechas), derbfhine and fintiu stewardship, Penal Law equitable trusts, and 32-county lawful trusts.' },
  { name: 'JURIS Holy Land', sub: 'holyland.juris.earth', url: 'https://holyland.juris.earth/private-trust-law/', desc: 'Torah Jubilee & Shemittah, Gospel oikonomoi stewardship, and Islamic Waqf endowment united on one shared land.' },
  { name: 'JURIS Panjab', sub: 'panjab.juris.earth', url: 'https://panjab.juris.earth/private-trust-law/', desc: 'Ik Onkar, Kirat Karo, Dasvandh, Langar, Guru ki Golak, ancestral pind & shamlat commons, and Sarkar-i-Khalsa.' },
  { name: 'JURIS Texas', sub: 'texas.juris.earth', url: 'https://texas.juris.earth/private-trust-law/', desc: 'English Common Law equity, the 1839 Republic of Texas Homestead Act, Spanish and Mexican ancestral land grants, Indigenous land stewardship, and Private Express Trusts held in conscience.' },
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
    .replace(/Learning &amp; History Archive/g, 'Historic Records')
    .replace(/Learning & History Archive/g, 'Historic Records')
    .replace(/Learning &amp; History/g, 'Historic Records')
    .replace(/Learning & History/g, 'Historic Records')
    .replace(/Learn Your History/g, 'Historic Records')
    .replace(/Twelve Indigenous equals drawn impartially by lot/g, "Twelve Indigenous equals drawn impartially from the jurisdiction's pool of peers")
    .replace(/drawn impartially by lot/g, "drawn impartially from the jurisdiction's pool of peers")
    .replace(/chosen by lot/g, "drawn impartially from the jurisdiction's pool of peers")
    .replace(/selected by lot/g, "drawn impartially from the jurisdiction's pool of peers")
    .replace(/\bby lot\b/gi, "from the jurisdiction's pool of peers");
}

function renderInline(text) {
  let out = escapeHtml(text);
  // Links [label](url)
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[a-zA-Z0-9\/_#.-]*)\)/g, (_, label, url) => {
    const cleanLabel = label.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/`([^`]+)`/g, '<code>$1</code>');
    return '<a href="' + url + '">' + cleanLabel + '</a>';
  });
  // Bold italic ***...***
  out = out.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  // Bold **...**
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Italic *...*
  out = out.replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g, '<em>$1</em>');
  // Inline code
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  return out;
}

function slugifyHeading(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\u00c0-\u024f\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 64);
}

function markdownToHtml(md) {
  const lines = normalizeEditorialText(md).replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) { i++; continue; }
    if (/^---+$/.test(trimmed)) {
      out.push('<hr class="rule" />');
      i++; continue;
    }
    const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const text = hMatch[2].trim();
      const tag = 'h' + Math.min(level, 4);
      const id = slugifyHeading(text.replace(/[*_`]/g, ''));
      out.push('<' + tag + (id ? ' id="' + id + '"' : '') + '>' + renderInline(text) + '</' + tag + '>');
      i++; continue;
    }
    if (trimmed.startsWith('>')) {
      const bqLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        bqLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      const paras = bqLines.join('\n').split(/\n\s*\n/).filter(Boolean);
      out.push('<blockquote>' + paras.map((p) => '<p>' + renderInline(p.replace(/\n/g, ' ')) + '</p>').join('') + '</blockquote>');
      continue;
    }
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
      const headerCells = trimmed.slice(1, -1).split('|').map((c) => c.trim());
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const rowCells = lines[i].trim().slice(1, -1).split('|').map((c) => c.trim());
        rows.push(rowCells);
        i++;
      }
      out.push('<div class="table-wrap"><table class="juris-table"><thead><tr>' +
        headerCells.map((c) => '<th>' + renderInline(c) + '</th>').join('') +
        '</tr></thead><tbody>' +
        rows.map((r) => '<tr>' + r.map((c) => '<td>' + renderInline(c) + '</td>').join('') + '</tr>').join('') +
        '</tbody></table></div>');
      continue;
    }
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      out.push('<ul>' + items.map((it) => '<li>' + renderInline(it) + '</li>').join('') + '</ul>');
      continue;
    }
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      out.push('<ol>' + items.map((it) => '<li>' + renderInline(it) + '</li>').join('') + '</ol>');
      continue;
    }
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,4}\s|---|>|\||[-*]\s|\d+\.\s)/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    const pText = pLines.join(' ');
    if (pText) {
      out.push('<p>' + renderInline(pText) + '</p>');
    }
  }
  return out.join('\n');
}

function buildRegionNavList(currentSlug) {
  return ALL_REGIONS_NAV.map((r) => {
    const isCurrent = r.slug === currentSlug;
    return '              <li><a href="' + r.url + '"' + (isCurrent ? ' aria-current="page"' : '') + '><span class="region-nav-num">' + r.num + '</span><span>' + escapeHtml(r.name) + '</span></a></li>';
  }).join('\n');
}

function buildThreeLawsFooterNav(currentLaw = 'trust') {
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

function buildMasterTrustSite() {
  const trustDir = path.join(REPO, 'subdomains/trust/site');
  const trustAssets = path.join(trustDir, 'assets');
  fs.mkdirSync(trustAssets, { recursive: true });

  // Copy shared base stylesheet (which already has SHARED_ARMS_CSS), _headers, SVGs from subdomains/arms/site/
  const armsSite = path.join(REPO, 'subdomains/arms/site');
  fs.copyFileSync(path.join(armsSite, '_headers'), path.join(trustDir, '_headers'));
  fs.copyFileSync(path.join(armsSite, 'styles.css'), path.join(trustDir, 'styles.css'));
  fs.copyFileSync(path.join(armsSite, 'favicon.svg'), path.join(trustDir, 'favicon.svg'));
  for (const svg of ['juris-emblem.svg', 'juris-pentagon.svg', 'juris-archive-seal.svg', 'juris-divider.svg']) {
    fs.copyFileSync(path.join(armsSite, 'assets', svg), path.join(trustAssets, svg));
  }

  // Extract Part I from /workspace/juris-private-trust-law.md
  const masterMd = fs.readFileSync('/workspace/juris-private-trust-law.md', 'utf8');
  const p1Start = masterMd.indexOf('## The Divine Trust: The Sacred Archetype of All Ownership');
  const p2Start = masterMd.indexOf('## PART II — SUBDOMAIN ARCHITECTURE');
  if (p1Start === -1 || p2Start === -1) throw new Error('Could not locate Part I in /workspace/juris-private-trust-law.md');
  let part1BodyMd = masterMd.slice(p1Start, p2Start).replace(/---\s*$/, '').trim();
  // Remove trailing duplicate bullet list of the 6 regions since we render the 6-region cards right below
  part1BodyMd = part1BodyMd.replace(/^- \*\*JURIS (England|Alba|Cymru|Éire|Holy Land|Panjab)\*\*.*$/gm, '').trim();

  const bodyHtml = markdownToHtml(part1BodyMd);

  const regionalCardsHtml = [
    '<section class="arms-regions-section" aria-labelledby="regional-trust-heading">',
    '  <p class="eyebrow">Regional Chapters &middot; Seven Living Traditions</p>',
    '  <h2 id="regional-trust-heading">Explore Private Trust Law in Your JURIS Region</h2>',
    '  <ul class="arms-regions-grid">',
    ...TRUST_CHAPTERS.map((c) =>
      '    <li><a href="' + c.url + '"><span class="arms-region-domain">' + c.sub + '</span><strong>' + escapeHtml(c.name) + '</strong><span>' + escapeHtml(c.desc) + '</span></a></li>'
    ),
    '  </ul>',
    '</section>',
  ].join('\n');

  const ogImg = 'https://trust.juris.earth/assets/og-trust.png';
  const ogAlt = "JURIS — Private Trust Law: The Law That Protects Property and Private Assets (trust.juris.earth)";
  const desc = "Private Trust Law is Pillar III of the Three Main Laws under One Common Law — the timeless Natural Law of conscience and fiduciary stewardship protecting property and private assets, standing alongside Authentic Trial by Jury and the Right to Bear Arms.";

  const indexHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Private Trust Law: The Law That Protects Property and Private Assets · JURIS</title>
  <meta name="description" content="${desc}" />
  <meta name="theme-color" content="#0A2240" />
  <meta name="color-scheme" content="light" />
  <link rel="canonical" href="https://trust.juris.earth/" />
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="JURIS — Jurors' United Referenda of Indigenous Sovereigns" />
  <meta property="og:title" content="Private Trust Law: The Law That Protects Property and Private Assets · JURIS" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:url" content="https://trust.juris.earth/" />
  <meta property="og:locale" content="en_GB" />
  <meta property="og:image" content="${ogImg}" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${ogAlt}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Private Trust Law: The Law That Protects Property and Private Assets · JURIS" />
  <meta name="twitter:description" content="${desc}" />
  <meta name="twitter:image" content="${ogImg}" />
  <meta name="twitter:image:alt" content="${ogAlt}" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="header-brand" href="/" aria-label="JURIS — Private Trust Law home">
        <img src="/assets/juris-emblem.svg" width="44" height="44" alt="" />
        <span class="header-wordmark"><span class="header-wordmark-name">JURIS &mdash; Private Trust Law</span><span class="header-wordmark-sub">JURIS Internatural · The Three Main Laws · Pillar III</span></span>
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
      <li><a href="#the-divine-trust-the-sacred-archetype-of-all-ownership">The Divine Trust</a></li>
      <li><a href="#unregistered-private-express-trusts-standing-outside-trs-and-st">Outside TRS</a></li>
      <li><a href="#regional-trust-heading">Regional Chapters</a></li>
      <li><a href="https://arms.juris.earth/">Right to Bear Arms</a></li>
      <li><a href="https://trust.juris.earth/" aria-current="page">Private Trust Law</a></li>
    </ul>
  </nav>
  <header class="page-head">
    <div class="wrap">
      <p class="eyebrow">JURIS Internatural · The Three Main Laws · Pillar III</p>
      <h1>Private Trust Law: The Law That Protects Property and Private Assets</h1>
      <p class="lead">Every living man and woman enters this earth endowed with three divine gifts: mind, body, and property. Authentic Trial by Jury guards the mind and conscience through lawful judgement; the Right to Bear Arms guards the body and the hearth against unlawful force; and Private Trust Law is the timeless law of conscience and fiduciary stewardship that protects property and the fruits of honest labour.</p>
      <p>No legislature invented the trust, no Crown granted it as a revocable privilege, and no administrative registry is required to bring a lawful Private Express Trust into existence. Across centuries of Natural Law, classical Equity, and sacred stewardship traditions, Private Trust Law stands as the shield separating honest family stewardship from public-sphere confiscation, inflation, and statutory capture.</p>
      <div class="arms-upward-bar">
        <a href="https://juris.earth/">&larr; Return to JURIS Internatural (juris.earth)</a>
        <a href="https://juris.earth/trial-by-jury/">Authentic Trial by Jury &rarr;</a>
        <a href="https://arms.juris.earth/">The Right to Bear Arms (arms.juris.earth) &rarr;</a>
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
          <p class="footer-heading">JURIS &mdash; Private Trust Law</p>
          <p>Dedicated master seat of Pillar III under One Common Law for JURIS Internatural &mdash; Jurors&rsquo; United Referenda of Indigenous Sovereigns. Open Source &mdash; free to utilise, copy, adapt, and deploy.</p>
        </div>
        <div>
          <p class="footer-heading">JURIS Internatural</p>
          <ul class="footer-links">
            <li><a href="https://juris.earth/">JURIS Home (juris.earth)</a></li>
            <li><a href="https://juris.earth/trial-by-jury/">Authentic Trial by Jury</a></li>
            <li><a href="https://arms.juris.earth/">The Right to Bear Arms (arms.juris.earth)</a></li>
            <li><a href="https://juris.earth/right-to-self-determination/">Right to Self-Determination</a></li>
            <li><a href="https://juris.earth/courts-of-conscience/">Courts of Conscience</a></li>
            <li><a href="https://juris.earth/trust-governance/">JURIS Trust &amp; Stewardship</a></li>
            <li><a href="https://juris.earth/juris-regions/">All 18 JURIS Regions</a></li>
            <li><a href="https://juris.earth/about/">About JURIS</a></li>
            <li><a href="https://juris.earth/contact/">Contact</a></li>
          </ul>
        </div>
      </div>
${buildThreeLawsFooterNav('trust')}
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
  <title>Page Not Found · JURIS — Private Trust Law</title>
  <meta name="robots" content="noindex, nofollow" />
  <meta name="theme-color" content="#0A2240" />
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="header-brand" href="/" aria-label="JURIS — Private Trust Law home">
        <img src="/assets/juris-emblem.svg" width="44" height="44" alt="" />
        <span class="header-wordmark"><span class="header-wordmark-name">JURIS &mdash; Private Trust Law</span><span class="header-wordmark-sub">JURIS Internatural · The Three Main Laws · Pillar III</span></span>
      </a>
    </div>
  </header>
  <main id="main" class="wrap page-body">
    <div class="err-box">
      <p class="eyebrow">404 &middot; Page Not Found</p>
      <h1>This page could not be found on trust.juris.earth</h1>
      <p>The page you requested does not exist or may have moved. Return to the Private Trust Law foundation or the JURIS Internatural hub below.</p>
      <div class="err-actions">
        <a class="arms-btn" href="/">Return to Private Trust Law &rarr;</a>
        <a class="arms-btn-ghost" href="https://juris.earth/">JURIS Internatural (juris.earth)</a>
      </div>
    </div>
  </main>
  <footer class="site-footer">
    <div class="wrap">
${buildThreeLawsFooterNav('trust')}
      <p class="fineprint">JURIS Internatural &middot; Jurors&rsquo; United Referenda of Indigenous Sovereigns &middot; Open Source</p>
    </div>
  </footer>
</body>
</html>
`;

  fs.writeFileSync(path.join(trustDir, 'index.html'), indexHtml, 'utf8');
  fs.writeFileSync(path.join(trustDir, '404.html'), html404, 'utf8');
  console.log('Built master site:', path.join(trustDir, 'index.html'), '& 404.html');
}

const REGIONAL_TRUST_PAGES = [
  {
    folder: '02-england',
    slug: 'england',
    subdomain: 'england.juris.earth',
    ogSlug: 'england',
    lang: 'en',
    locale: 'en_GB',
    outRel: 'private-trust-law/index.html',
    homeRel: 'index.html',
    homeHref: '/',
    armsHref: '/right-to-bear-arms/',
    armsLabel: 'Right to Bear Arms',
    trustLabel: 'Private Trust Law',
    brandName: 'JURIS England',
    brandSub: 'JURIS Internatural · The Three Main Laws · Pillar III',
    pageTitle: 'Private Trust Law in England: Stewardship Held in Conscience · JURIS England',
    description: "From medieval uses, Magna Carta (1215), and the Charter of the Forest (1217) to classical English Equity, Knight v Knight, Milroy v Lord, and unregistered Private Express Trusts in England.",
    eyebrow: 'JURIS England · The Three Main Laws · Pillar III',
    h1: 'Private Trust Law in England: Stewardship Held in Conscience',
    breadcrumbHome: 'JURIS England',
    breadcrumbCurrent: 'Private Trust Law',
    srcPath: '/workspace/JURIS/01-JURIS-Nations/02-JURIS-England/Private-Trust-Law-England.md',
    startMarker: '# Private Trust Law in England: Stewardship Held in Conscience',
    skipFirstLine: true,
    endMarker: null,
    card: {
      eyebrow: 'The Three Main Laws · Pillar III · The Law of Property',
      title: "Held in Conscience: England's Native Shield for Hearth and Home",
      bodyHtml: '<p>When the foreign Norman conquest of 1066 made every acre of England a tenure held of the Crown, English freeholders answered with the <em>use</em> &mdash; land placed with trusted friends and protected in conscience by the Court of Chancery. From Magna Carta and the Charter of the Forest to <em>Knight v Knight</em> and <em>Milroy v Lord</em>, equity has always been the ordinary English family&rsquo;s lawful way to steward what it has earned for the generations to come.</p>',
      ctaHref: '/private-trust-law/',
      ctaLabel: 'Steward Your Estate in Conscience &rarr;',
      masterLabel: 'Master Pillar: trust.juris.earth &rarr;',
    },
  },
  {
    folder: '01-alba',
    slug: 'alba',
    subdomain: 'alba.juris.earth',
    ogSlug: 'alba',
    lang: 'en',
    locale: 'en_GB',
    outRel: 'private-trust-law/index.html',
    homeRel: 'index.html',
    homeHref: '/',
    armsHref: '/right-to-bear-arms/',
    armsLabel: 'Right to Bear Arms',
    trustLabel: 'Private Trust Law',
    brandName: 'JURIS Alba (Scotland)',
    brandSub: 'JURIS Internatural · The Three Main Laws · Pillar III',
    pageTitle: 'Private Trust Law in Alba: The Law That Protects Property · JURIS Alba',
    description: "Dùthchas kin-stewardship, Scots law separate patrimony, the Declaration of Arbroath (1320), the Claim of Right (1689), and unregistered Private Express Trusts in Alba.",
    eyebrow: 'JURIS Alba · The Three Main Laws · Pillar III',
    h1: 'Private Trust Law in Alba: The Law That Protects Property',
    breadcrumbHome: 'JURIS Alba',
    breadcrumbCurrent: 'Private Trust Law',
    langSwitch: [
      { label: 'EN', href: '/private-trust-law/', active: true },
      { label: 'GD', href: '/gd/private-trust-law/', active: false },
    ],
    srcPath: '/workspace/JURIS/01-JURIS-Nations/01-JURIS-Alba-Scotland/Alba-Site-Information-Set/11-Private-Trust-Law-Alba-English.md',
    startMarker: '# Private Trust Law in Alba: The Law That Protects Property',
    skipFirstLine: true,
    endMarker: null,
    card: {
      eyebrow: 'The Three Main Laws · Pillar III · The Law of Property',
      title: 'Private Trust Law in Alba',
      bodyHtml: '<p>The Gael never owned the land as a commodity. Under <em>d&ugrave;thchas</em> the kindred held it in trust for those yet unborn, and Scots law still keeps trust property apart from the trustee&rsquo;s own estate as a separate patrimony. A properly constituted, unregistered Private Express Trust carries that stewardship into the life of every Scottish household today.</p>',
      ctaHref: '/private-trust-law/',
      ctaLabel: 'Read Private Trust Law in Alba &rarr;',
      masterLabel: 'Master Pillar: trust.juris.earth &rarr;',
    },
  },
  {
    folder: '01-alba',
    slug: 'alba',
    subdomain: 'alba.juris.earth',
    ogSlug: 'alba',
    lang: 'gd',
    locale: 'gd_GB',
    outRel: 'gd/private-trust-law/index.html',
    homeRel: 'gd/index.html',
    homeHref: '/gd/',
    armsHref: '/gd/right-to-bear-arms/',
    armsLabel: 'Còir air Airm a Ghiùlan',
    trustLabel: 'Lagh nan Urrasan Prìobhaideach',
    brandName: 'JURIS Alba (Gàidhlig)',
    brandSub: 'JURIS Eadar-Nàdarra · Na Trì Prìomh Laghan · Colbh III',
    pageTitle: 'Lagh nan Urrasan Prìobhaideach ann an Alba · JURIS Alba',
    description: "Dùthchas, lagh na h-Alba air seilbh urrais mar patrimony air leth, Gairm Obar Bhrothaig (1320), Tagradh na Còrach (1689), agus Urrasan Prìobhaideach Soilleir gun chlàradh.",
    eyebrow: 'JURIS Alba · Na Trì Prìomh Laghan · Colbh III',
    h1: 'Lagh nan Urrasan Prìobhaideach ann an Alba: An Lagh a Dhìonas Seilbh',
    breadcrumbHome: 'JURIS Alba (Gàidhlig)',
    breadcrumbCurrent: 'Lagh nan Urrasan Prìobhaideach',
    langSwitch: [
      { label: 'EN', href: '/private-trust-law/', active: false },
      { label: 'GD', href: '/gd/private-trust-law/', active: true },
    ],
    srcPath: '/workspace/JURIS/01-JURIS-Nations/01-JURIS-Alba-Scotland/Alba-Site-Information-Set/11-Private-Trust-Law-Alba-Scottish-Gaelic.md',
    startMarker: '# Lagh nan Urrasan Prìobhaideach ann an Alba: An Lagh a Dhìonas Seilbh',
    skipFirstLine: true,
    endMarker: null,
    card: {
      eyebrow: 'Na Trì Prìomh Laghan · Colbh III · Lagh na Seilbh',
      title: 'Lagh nan Urrasan Prìobhaideach ann an Alba',
      bodyHtml: '<p>Cha robh am fearann riamh na bhathar aig a&rsquo; Gh&agrave;idheal. Fo <em>dh&ugrave;thchas</em> bha an cinneadh ga chumail ann an urras dhaibhsan nach do rugadh fhathast, agus tha lagh na h-Alba fhathast a&rsquo; cumail seilbh urrais air leth bho oighreachd an urrasair fh&egrave;in. Tha Urras Pr&igrave;obhaideach Soilleir gun chl&agrave;radh a&rsquo; toirt na sti&ugrave;bhardachd sin a-steach do bheatha gach teaghlaich an-diugh.</p>',
      ctaHref: '/gd/private-trust-law/',
      ctaLabel: 'Leugh Lagh nan Urrasan Prìobhaideach ann an Alba &rarr;',
      masterLabel: 'Prìomh Chòir: trust.juris.earth &rarr;',
    },
  },
  {
    folder: '04-cymru',
    slug: 'cymru',
    subdomain: 'cymru.juris.earth',
    ogSlug: 'cymru',
    lang: 'en',
    locale: 'en_GB',
    outRel: 'private-trust-law/index.html',
    homeRel: 'index.html',
    homeHref: '/',
    armsHref: '/right-to-bear-arms/',
    armsLabel: 'Right to Bear Arms',
    trustLabel: 'Private Trust Law',
    brandName: 'JURIS Cymru (Wales)',
    brandSub: 'JURIS Internatural · The Three Main Laws · Pillar III',
    pageTitle: 'Private Trust Law in Cymru: The Law That Protects Property · JURIS Cymru',
    description: "Cyfraith Hywel, the gwely and gafael kindred holding, Llywelyn and Glyndŵr, and the restoration of stewardship in Cymru through the Divine Trust and Private Express Trusts.",
    eyebrow: 'JURIS Cymru · The Three Main Laws · Pillar III',
    h1: 'Private Trust Law in Cymru: The Law That Protects Property and Private Assets',
    breadcrumbHome: 'JURIS Cymru',
    breadcrumbCurrent: 'Private Trust Law',
    langSwitch: [
      { label: 'EN', href: '/private-trust-law/', active: true },
      { label: 'CY', href: '/cy/private-trust-law/', active: false },
    ],
    srcPath: '/workspace/JURIS/01-JURIS-Nations/04-JURIS-Cymru-Wales/PRIVATE-TRUST-LAW-English.md',
    startMarker: '# Private Trust Law in Cymru: The Law That Protects Property and Private Assets',
    skipFirstLine: true,
    endMarker: '### Sources for verification',
    card: {
      eyebrow: 'The Three Main Laws · Pillar III · The Law of Property',
      title: 'Private Trust Law — The Law That Protects Property and Private Assets',
      bodyHtml: '<p>Under the Laws of Hywel Dda, Welsh land was never a king&rsquo;s to seize: it rested with the kindred, the <em>gwely</em>, shared fairly among every branch of the family. Discover how that living stewardship was dismantled by statute, never by consent &mdash; and how Cymru restores it through the Divine Trust, the Private Express Trust and Authentic Trial by Jury.</p>',
      ctaHref: '/private-trust-law/',
      ctaLabel: 'Reclaim the Law of Stewardship &rarr;',
      masterLabel: 'Master Pillar: trust.juris.earth &rarr;',
    },
  },
  {
    folder: '04-cymru',
    slug: 'cymru',
    subdomain: 'cymru.juris.earth',
    ogSlug: 'cymru',
    lang: 'cy',
    locale: 'cy_GB',
    outRel: 'cy/private-trust-law/index.html',
    homeRel: 'cy/index.html',
    homeHref: '/cy/',
    armsHref: '/cy/right-to-bear-arms/',
    armsLabel: 'Hawl i Ddwyn Arfau',
    trustLabel: 'Cyfraith Ymddiriedolaethau Preifat',
    brandName: 'JURIS Cymru (Cymraeg)',
    brandSub: 'JURIS Rhyng-naturiol · Y Tair Prif Gyfraith · Colofn III',
    pageTitle: 'Cyfraith Ymddiriedolaethau Preifat yng Nghymru · JURIS Cymru',
    description: "Cyfraith Hywel, y gwely a'r gafael, Llywelyn a Glyndŵr, ac adfer stiwardiaeth yng Nghymru drwy'r Ymddiriedolaeth Ddwyfol a'r Ymddiriedolaeth Breifat Ddatganedig.",
    eyebrow: 'JURIS Cymru · Y Tair Prif Gyfraith · Colofn III',
    h1: "Cyfraith Ymddiriedolaethau Preifat yng Nghymru: Y Gyfraith sy'n Gwarchod Eiddo ac Asedau Preifat",
    breadcrumbHome: 'JURIS Cymru (Cymraeg)',
    breadcrumbCurrent: 'Cyfraith Ymddiriedolaethau Preifat',
    langSwitch: [
      { label: 'EN', href: '/private-trust-law/', active: false },
      { label: 'CY', href: '/cy/private-trust-law/', active: true },
    ],
    srcPath: '/workspace/JURIS/01-JURIS-Nations/04-JURIS-Cymru-Wales/PRIVATE-TRUST-LAW-Welsh.md',
    startMarker: "# Cyfraith Ymddiriedolaethau Preifat yng Nghymru: Y Gyfraith sy'n Gwarchod Eiddo ac Asedau Preifat",
    skipFirstLine: true,
    endMarker: '### Ffynonellau i\'w gwirio',
    card: {
      eyebrow: 'Y Tair Prif Gyfraith · Colofn III · Cyfraith Eiddo',
      title: "Cyfraith Ymddiriedolaethau Preifat — Y Gyfraith sy'n Gwarchod Eiddo ac Asedau Preifat",
      bodyHtml: '<p>Dan Gyfraith Hywel Dda, nid eiddo&rsquo;r brenin i&rsquo;w gipio oedd tir Cymru: perthynai i&rsquo;r tylwyth, i&rsquo;r <em>gwely</em>, ac fe&rsquo;i rhennid yn deg rhwng pob cangen o&rsquo;r teulu. Darganfyddwch sut y datgymalwyd y stiwardiaeth fyw honno drwy statud, nid drwy gydsyniad &mdash; a sut y mae Cymru&rsquo;n ei hadfer drwy&rsquo;r Ymddiriedolaeth Ddwyfol, yr Ymddiriedolaeth Breifat Ddatganedig a Threial Gwirioneddol gan Reithgor.</p>',
      ctaHref: '/cy/private-trust-law/',
      ctaLabel: 'Adennill Cyfraith Stiwardiaeth &rarr;',
      masterLabel: 'Prif Golofn: trust.juris.earth &rarr;',
    },
  },
  {
    folder: '03-eire',
    slug: 'eire',
    subdomain: 'eire.juris.earth',
    ogSlug: 'eire',
    lang: 'en',
    locale: 'en_IE',
    outRel: 'private-trust-law/index.html',
    homeRel: 'index.html',
    homeHref: '/',
    armsHref: '/right-to-bear-arms/',
    armsLabel: 'Right to Bear Arms',
    trustLabel: 'Private Trust Law',
    brandName: 'JURIS na hÉireann (Ireland)',
    brandSub: 'JURIS Internatural · The Three Main Laws · Pillar III',
    pageTitle: 'Private Trust Law in Éire: The Law That Protects Property · JURIS na hÉireann',
    description: "Brehon Law (Fénechas), the derbfhine and fintiu, Penal Law equitable trusts, and unregistered Private Express Trust stewardship across all thirty-two counties of Éire.",
    eyebrow: 'JURIS na hÉireann · The Three Main Laws · Pillar III',
    h1: 'Private Trust Law: The Law That Protects Property and Private Assets',
    breadcrumbHome: 'JURIS na hÉireann',
    breadcrumbCurrent: 'Private Trust Law',
    langSwitch: [
      { label: 'EN', href: '/private-trust-law/', active: true },
      { label: 'GA', href: '/ga/private-trust-law/', active: false },
    ],
    srcPath: '/workspace/JURIS/01-JURIS-Nations/03-JURIS-Eire-Ireland/PRIVATE-TRUST-LAW-English.md',
    startMarker: '# Private Trust Law: The Law That Protects Property and Private Assets',
    skipFirstLine: true,
    endMarker: null,
    card: {
      eyebrow: 'The Three Main Laws · Pillar III · The Law of Property',
      title: 'Private Trust Law — The Law That Protects Property and Private Assets',
      bodyHtml: '<p>Under ancient Brehon Law (<em>F&eacute;nechas</em>), ancestral Irish land (<em>fintiu</em>) was held in sacred kin-stewardship by the <em>derbfhine</em> across generations &mdash; never owned absolutely by any king or state. When 18th-century Penal Laws sought to strip Irish families of every acre, secret equitable trusts held in conscience preserved ancestral estates outside hostile statutes. Reclaim the Divine Trust and unregistered Private Express Trust stewardship across all thirty-two counties.</p>',
      ctaHref: '/private-trust-law/',
      ctaLabel: "Explore Éire's Private Trust Law &rarr;",
      masterLabel: 'Master Pillar: trust.juris.earth &rarr;',
    },
  },
  {
    folder: '03-eire',
    slug: 'eire',
    subdomain: 'eire.juris.earth',
    ogSlug: 'eire',
    lang: 'ga',
    locale: 'ga_IE',
    outRel: 'ga/private-trust-law/index.html',
    homeRel: 'ga/index.html',
    homeHref: '/ga/',
    armsHref: '/ga/right-to-bear-arms/',
    armsLabel: 'Ceart Airm a Iompar',
    trustLabel: 'Dlí na nIontaobhas Príobháideach',
    brandName: 'JURIS na hÉireann (Gaeilge)',
    brandSub: 'JURIS Idir-Nádúrtha · Na Trí Phríomhdhlí · Colún III',
    pageTitle: 'Dlí na nIontaobhas Príobháideach in Éirinn · JURIS na hÉireann',
    description: "Dlí na mBreithiún (Fénechas), an derbfhine agus fintiu, iontaobhais rúnda cothromais faoi na Péindlíthe, agus Iontaobhais Sainráite Príobháideacha neamhchláraithe ar fud 32 contae na hÉireann.",
    eyebrow: 'JURIS na hÉireann · Na Trí Phríomhdhlí · Colún III',
    h1: 'Dlí na nIontaobhas Príobháideach: An Dlí a Chosnaíonn Maoin agus Sócmhainní Príobháideacha',
    breadcrumbHome: 'JURIS na hÉireann (Gaeilge)',
    breadcrumbCurrent: 'Dlí na nIontaobhas Príobháideach',
    langSwitch: [
      { label: 'EN', href: '/private-trust-law/', active: false },
      { label: 'GA', href: '/ga/private-trust-law/', active: true },
    ],
    srcPath: '/workspace/JURIS/01-JURIS-Nations/03-JURIS-Eire-Ireland/PRIVATE-TRUST-LAW-Irish.md',
    startMarker: '# Dlí na nIontaobhas Príobháideach: An Dlí a Chosnaíonn Maoin agus Sócmhainní Príobháideacha',
    skipFirstLine: true,
    endMarker: null,
    card: {
      eyebrow: 'Na Trí Phríomhdhlí · Colún III · Dlí na Maoine',
      title: 'Dlí na nIontaobhas Príobháideach — An Dlí a Chosnaíonn Maoin agus Sócmhainní Príobháideacha',
      bodyHtml: '<p>Faoi Dhl&iacute; &aacute;rsa na mBreithi&uacute;n (<em>F&eacute;nechas</em>), coinn&iacute;odh talamh d&uacute;chais na h&Eacute;ireann (<em>fintiu</em>) faoi mhaorsacht naofa chine ag an <em>derbfhine</em> &oacute; ghl&uacute;in go gl&uacute;in. Nuair a rinne P&eacute;indl&iacute;the an 18&uacute; haois iarracht gach acra a bhaint de theaghlaigh na h&Eacute;ireann, chaomhnaigh iontaobhais r&uacute;nda cothromais east&aacute;it shinseartha taobh amuigh de reachtanna naimhdeacha.</p>',
      ctaHref: '/ga/private-trust-law/',
      ctaLabel: 'Fiosraigh Dlí na nIontaobhas Príobháideach in Éirinn &rarr;',
      masterLabel: 'Príomhcholún: trust.juris.earth &rarr;',
    },
  },
  {
    folder: '16-theholyland',
    slug: 'holyland',
    subdomain: 'holyland.juris.earth',
    ogSlug: 'holyland',
    lang: 'en',
    locale: 'en_GB',
    outRel: 'private-trust-law/index.html',
    homeRel: 'index.html',
    homeHref: '/',
    armsHref: '/right-to-bear-arms/',
    armsLabel: 'Right to Bear Arms',
    trustLabel: 'Private Trust Law',
    brandName: 'JURIS The Holy Land',
    brandSub: 'JURIS Internatural · The Three Main Laws · Pillar III',
    pageTitle: 'Private Trust Law in the Holy Land · JURIS The Holy Land',
    description: "Torah Jubilee & Shemittah, Gospel oikonomoi custodianship, and Islamic Waqf perpetual endowment united as one shared law of stewardship on the Holy Land.",
    eyebrow: 'JURIS The Holy Land · The Three Main Laws · Pillar III',
    h1: 'Private Trust Law in the Holy Land',
    breadcrumbHome: 'JURIS The Holy Land',
    breadcrumbCurrent: 'Private Trust Law',
    srcPath: '/workspace/holy-land/case/private-trust-law.md',
    startMarker: '# Private Trust Law in the Holy Land',
    skipFirstLine: true,
    endMarker: null,
    card: {
      eyebrow: 'The Three Main Laws · Pillar III · The Law of Property',
      title: 'Private Trust Law: Protecting Stewardship on One Shared Land',
      bodyHtml: '<p>From the Torah&rsquo;s Jubilee command (<em>&ldquo;for the land is mine&rdquo;</em>) to the Gospel&rsquo;s faithful stewards (<em>oikonomoi</em>) and the Islamic <em>waqf</em>, all three Scriptures agree that no king, mandate or corporate state owns the Holy Land. JURIS restores unregistered Private Express Trusts and an ownerless regional Land Trust &mdash; standing beside Authentic Trial by Jury and the Right to Bear Arms.</p>',
      ctaHref: '/private-trust-law/',
      ctaLabel: 'Read the Holy Land Private Trust Law &rarr;',
      masterLabel: 'Master Pillar: trust.juris.earth &rarr;',
    },
  },
  {
    folder: '17-panjab',
    slug: 'panjab',
    subdomain: 'panjab.juris.earth',
    ogSlug: 'panjab',
    lang: 'en',
    locale: 'en_GB',
    outRel: 'private-trust-law/index.html',
    homeRel: 'index.html',
    homeHref: '/',
    armsHref: '/right-to-bear-arms/',
    armsLabel: 'Right to Bear Arms',
    trustLabel: 'Private Trust Law',
    brandName: 'JURIS Panjab',
    brandSub: 'JURIS Internatural · The Three Main Laws · Pillar III',
    pageTitle: 'Private Trust Law in Panjab: Generational Stewardship · JURIS Panjab',
    description: "Ik Onkar, Kirat Karo, Vand Chhako, Dasvandh, Langar, Guru ki Golak, ancestral pind & shamlat commons, and Maharaja Ranjit Singh's Sarkar-i-Khalsa trusteeship in Panjab.",
    eyebrow: 'JURIS Panjab · The Three Main Laws · Pillar III',
    h1: 'Private Trust Law: The Law That Protects Property and Generational Stewardship',
    breadcrumbHome: 'JURIS Panjab',
    breadcrumbCurrent: 'Private Trust Law',
    srcPath: '/workspace/JURIS/01-JURIS-Nations/JURIS-Panjab/PRIVATE-TRUST-LAW-PANJAB.md',
    startMarker: '# Private Trust Law: The Law That Protects Property and Generational Stewardship',
    skipFirstLine: true,
    endMarker: '## SECTION 3 — VERIFIED REFERENCES',
    card: {
      eyebrow: 'The Three Main Laws · Pillar III · Kirat Karo & Vand Chhako',
      title: 'Private Trust Law: The Law That Protects Property and Generational Stewardship',
      bodyHtml: '<p>In Panjab, sacred fiduciary stewardship is lived through <em>Ik Onkar</em> (&#x0A74;), <em>Kirat Karo</em> (honest labour), <em>Vand Chhako</em> (sharing the fruits), <em>Dasvandh</em>, <em>Langar</em>, <em>Guru ki Golak</em>, ancestral <em>pind</em> and <em>shamlat</em> commons, and Maharaja Ranjit Singh&rsquo;s <em>Sarkar-i-Khalsa</em> trusteeship &mdash; shielding family estates and community wealth outside colonial and statutory registries.</p>',
      ctaHref: '/private-trust-law/',
      ctaLabel: 'Read the Panjab Charter of Private Trust Stewardship &rarr;',
      masterLabel: 'Master Pillar: trust.juris.earth &rarr;',
    },
  },
];

function extractBodyFromDraft(cfg) {
  const raw = fs.readFileSync(cfg.srcPath, 'utf8').replace(/\r\n/g, '\n');
  const startIdx = raw.indexOf(cfg.startMarker);
  if (startIdx === -1) throw new Error('startMarker not found in ' + cfg.srcPath + ': ' + cfg.startMarker);
  let body = raw.slice(startIdx);
  if (cfg.skipFirstLine) {
    const nl = body.indexOf('\n');
    body = nl === -1 ? '' : body.slice(nl + 1);
  }
  if (cfg.endMarker) {
    const endIdx = body.indexOf(cfg.endMarker);
    if (endIdx !== -1) body = body.slice(0, endIdx);
  }
  return body.replace(/---\s*$/, '').trim();
}

function buildRegionalTrustPage(cfg) {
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
      <li><a href="${cfg.armsHref}">${escapeHtml(cfg.armsLabel)}</a></li>
      <li><a href="${cfg.card.ctaHref}" aria-current="page">${escapeHtml(cfg.trustLabel)}</a></li>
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
        <a href="https://trust.juris.earth/">&uarr; Master Pillar: Private Trust Law (trust.juris.earth)</a>
        <a href="${cfg.armsHref}">${escapeHtml(cfg.armsLabel)} (${escapeHtml(cfg.brandName)}) &rarr;</a>
        <a href="https://arms.juris.earth/">The Right to Bear Arms (arms.juris.earth) &rarr;</a>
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
            <li><a href="https://trust.juris.earth/">Private Trust Law (trust.juris.earth)</a></li>
            <li><a href="https://arms.juris.earth/">The Right to Bear Arms (arms.juris.earth)</a></li>
            <li><a href="https://juris.earth/trial-by-jury/">Authentic Trial by Jury</a></li>
            <li><a href="https://juris.earth/right-to-self-determination/">Right to Self-Determination</a></li>
            <li><a href="https://juris.earth/courts-of-conscience/">Courts of Conscience</a></li>
            <li><a href="https://juris.earth/juris-regions/">All 18 JURIS Regions</a></li>
            <li><a href="https://juris.earth/about/">About JURIS</a></li>
            <li><a href="https://juris.earth/contact/">Contact</a></li>
          </ul>
        </div>
      </div>
${buildThreeLawsFooterNav('trust')}
      <p class="fineprint">JURIS Internatural &middot; Jurors&rsquo; United Referenda of Indigenous Sovereigns &middot; Ownerless Distributed Internatural Trust &middot; Open Source &middot; Sacred Geometry Civic Edition</p>
    </div>
  </footer>
</body>
</html>
`;

  fs.writeFileSync(outPath, html, 'utf8');
  console.log('Built regional trust page:', path.relative(REPO, outPath));
}

function injectHomepageSummaryCardAndNav(cfg) {
  const siteDir = path.join(REPO, 'nations', cfg.folder, 'site');
  const homePath = path.join(siteDir, cfg.homeRel);
  let html = fs.readFileSync(homePath, 'utf8');

  // 1. Inject Trust Summary Card right after ARMS-SUMMARY-CARD:END
  const startTag = '<!-- TRUST-SUMMARY-CARD:START -->';
  const endTag = '<!-- TRUST-SUMMARY-CARD:END -->';
  const block = [
    startTag,
    '      <section class="arms-summary-card" aria-labelledby="trust-pillar-heading">',
    '        <p class="arms-summary-eyebrow">' + escapeHtml(cfg.card.eyebrow) + '</p>',
    '        <h2 id="trust-pillar-heading">' + escapeHtml(cfg.card.title) + '</h2>',
    '        ' + cfg.card.bodyHtml,
    '        <div class="arms-summary-actions">',
    '          <a class="arms-btn" href="' + cfg.card.ctaHref + '">' + cfg.card.ctaLabel + '</a>',
    '          <a class="arms-btn-ghost" href="https://trust.juris.earth/">' + cfg.card.masterLabel + '</a>',
    '        </div>',
    '      </section>',
    endTag,
  ].join('\n');

  if (html.includes(startTag) && html.includes(endTag)) {
    html = html.replace(new RegExp(startTag + '[\\s\\S]*?' + endTag), block);
  } else {
    const armsEnd = '<!-- ARMS-SUMMARY-CARD:END -->';
    const idx = html.indexOf(armsEnd);
    if (idx === -1) throw new Error('Could not find ARMS-SUMMARY-CARD:END in ' + homePath);
    const insertPos = idx + armsEnd.length;
    html = html.slice(0, insertPos) + '\n      ' + block + html.slice(insertPos);
  }

  // 2. Place regional Right to Bear Arms & Private Trust Law in the two right-hand slots of <nav class="primary-nav">
  const navStart = '<!-- PILLAR-NAV-LINKS:START -->';
  const navEnd = '<!-- PILLAR-NAV-LINKS:END -->';
  const navBlock = [
    navStart,
    '      <li><a href="' + cfg.armsHref + '">' + escapeHtml(cfg.armsLabel) + '</a></li>',
    '      <li><a href="' + cfg.card.ctaHref + '">' + escapeHtml(cfg.trustLabel) + '</a></li>',
    '      ' + navEnd,
  ].join('\n');

  if (html.includes(navStart) && html.includes(navEnd)) {
    html = html.replace(new RegExp(navStart + '[\\s\\S]*?' + navEnd), navBlock);
  } else {
    // Insert right before </ul> inside <nav class="primary-nav">
    const navMatch = html.match(/(<nav class="primary-nav"[^>]*>[\s\S]*?)(<\/ul>\s*<\/nav>)/);
    if (!navMatch || navMatch.index === undefined) {
      throw new Error('Could not find <nav class="primary-nav"> in ' + homePath);
    }
    const replacement = navMatch[1] + '      ' + navBlock + '\n    ' + navMatch[2];
    html = html.slice(0, navMatch.index) + replacement + html.slice(navMatch.index + navMatch[0].length);
  }

  fs.writeFileSync(homePath, html, 'utf8');
  console.log('Updated homepage card & primary-nav:', path.relative(REPO, homePath));
}

// Run all steps
buildMasterTrustSite();

for (const cfg of REGIONAL_TRUST_PAGES) {
  buildRegionalTrustPage(cfg);
  injectHomepageSummaryCardAndNav(cfg);
}

console.log('All Private Trust Law pages, homepage summary cards, and nav updates built successfully.');

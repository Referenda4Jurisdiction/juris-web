// Generates all 14 upgraded regional subdomains (EN + native-tongue editions),
// injects the zero-JS CSP-safe JURIS Regions dropdown into ALL 17 regional subdomains
// (including 09-catalunya, 16-theholyland, and 17-panjab), and syncs unified styles.css + _headers.
import fs from 'node:fs';
import path from 'node:path';
import { regionsPart1 } from './region-data-part1.mjs';
import { regionsPart2 } from './region-data-part2.mjs';
import { installPolishGuard } from './subdomain-mobile-polish.mjs';

installPolishGuard();

const OG_LOCALE_MAP = {
  en: 'en_GB', gd: 'gd_GB', ga: 'ga_IE', cy: 'cy_GB', kw: 'kw_GB', gv: 'gv_IM',
  br: 'br_FR', eu: 'eu_ES', ca: 'ca_ES', fr: 'fr_FR', oc: 'oc_FR', es: 'es_ES',
  gl: 'gl_ES', it: 'it_IT', tr: 'tr_TR', ar: 'ar_PS', he: 'he_IL', pa: 'pa_IN',
};
function ogSlugForDomain(domain) { return domain.split('.')[0]; }

const root = new URL('..', import.meta.url).pathname;

const ALL_REGIONS = [
  { num: '01', slug: 'alba', label: 'Alba (Scotland)', url: 'https://alba.juris.earth/' },
  { num: '02', slug: 'england', label: 'England', url: 'https://england.juris.earth/' },
  { num: '03', slug: 'eire', label: 'Éire (Ireland)', url: 'https://eire.juris.earth/' },
  { num: '04', slug: 'cymru', label: 'Cymru (Wales)', url: 'https://cymru.juris.earth/' },
  { num: '05', slug: 'kernow', label: 'Kernow (Cornwall)', url: 'https://kernow.juris.earth/' },
  { num: '06', slug: 'mannin', label: 'Ellan Vannin (Isle of Man)', url: 'https://mannin.juris.earth/' },
  { num: '07', slug: 'breizh', label: 'Breizh (Brittany)', url: 'https://breizh.juris.earth/' },
  { num: '08', slug: 'euskal-herria', label: 'Euskal Herria (Basque Country)', url: 'https://euskal-herria.juris.earth/' },
  { num: '09', slug: 'catalunya', label: 'Catalunya & València', url: 'https://catalunya.juris.earth/' },
  { num: '10', slug: 'picts', label: 'Picts', url: 'https://picts.juris.earth/' },
  { num: '11', slug: 'gauls', label: 'Gauls', url: 'https://gauls.juris.earth/' },
  { num: '12', slug: 'occitania', label: 'Occitània (Cathars)', url: 'https://occitania.juris.earth/' },
  { num: '13', slug: 'celtiberians', label: 'Celtiberians (incl. Galicia)', url: 'https://celtiberians.juris.earth/' },
  { num: '14', slug: 'lepontii', label: 'Lepontii', url: 'https://lepontii.juris.earth/' },
  { num: '15', slug: 'galatians', label: 'Galatians', url: 'https://galatians.juris.earth/' },
  { num: '16', slug: 'theholyland', label: 'The Holy Land', url: 'https://holyland.juris.earth/' },
  { num: '17', slug: 'panjab', label: 'Panjab', url: 'https://panjab.juris.earth/' },
];

const REGION_NAV_MARKER = '/* ---------- Header Regions Dropdown (Zero-JS CSP-Safe) ---------- */';
const REGION_NAV_CSS = [
  '',
  REGION_NAV_MARKER,
  '.region-nav { position: relative; }',
  '.region-nav-trigger {',
  '  list-style: none; cursor: pointer; display: inline-flex; align-items: center; gap: 0.45rem;',
  '  font-size: 0.85rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;',
  '  color: var(--gold-soft); padding: 0.38rem 0.82rem; border: 1px solid rgba(176, 141, 87, 0.58);',
  '  background: rgba(255, 255, 255, 0.04); user-select: none;',
  '  transition: background 120ms ease, color 120ms ease, border-color 120ms ease;',
  '}',
  '.region-nav-trigger::-webkit-details-marker { display: none; }',
  '.region-nav-trigger:hover, .region-nav[open] .region-nav-trigger {',
  '  background: rgba(176, 141, 87, 0.18); color: var(--white); border-color: var(--gold);',
  '}',
  '.region-nav-caret { font-size: 0.72rem; line-height: 1; transition: transform 140ms ease; }',
  '.region-nav[open] .region-nav-caret { transform: rotate(180deg); }',
  '.region-nav-panel {',
  '  position: absolute; top: calc(100% + 0.45rem); right: 0; z-index: 80;',
  '  min-width: 17.5rem; max-width: min(21rem, 90vw); max-height: 75vh; overflow-y: auto;',
  '  background: var(--navy); border: 1px solid var(--gold);',
  '  box-shadow: 0 12px 32px rgba(5, 16, 32, 0.45); padding: 0.45rem 0;',
  '}',
  '[dir="rtl"] .region-nav-panel { right: auto; left: 0; text-align: right; }',
  '[dir="rtl"] .region-nav-trigger { letter-spacing: 0; text-transform: none; }',
  '.region-nav-home {',
  '  display: block; padding: 0.55rem 0.95rem; font-family: var(--serif); font-size: 0.9rem;',
  '  font-weight: 700; letter-spacing: 0.04em; color: var(--gold-soft); text-decoration: none;',
  '  transition: background 120ms ease, color 120ms ease;',
  '}',
  '.region-nav-home:hover { background: rgba(176, 141, 87, 0.16); color: var(--white); }',
  '.region-nav-divider { display: block; height: 1px; margin: 0.3rem 0.75rem; background: rgba(176, 141, 87, 0.35); }',
  '.region-nav-list { list-style: none; margin: 0; padding: 0; }',
  '.region-nav-list a {',
  '  display: flex; align-items: baseline; gap: 0.55rem; padding: 0.42rem 0.95rem;',
  '  font-size: 0.85rem; color: #e6e2d8; text-decoration: none; border-left: 3px solid transparent;',
  '  transition: background 120ms ease, color 120ms ease, border-color 120ms ease;',
  '}',
  '[dir="rtl"] .region-nav-list a { border-left: 0; border-right: 3px solid transparent; }',
  '.region-nav-list a:hover { background: rgba(176, 141, 87, 0.16); color: var(--white); border-left-color: var(--gold-soft); }',
  '[dir="rtl"] .region-nav-list a:hover { border-left-color: transparent; border-right-color: var(--gold-soft); }',
  '.region-nav-list a.is-current { background: rgba(176, 141, 87, 0.22); color: var(--white); font-weight: 700; border-left-color: var(--gold); }',
  '[dir="rtl"] .region-nav-list a.is-current { border-left-color: transparent; border-right-color: var(--gold); }',
  '.region-nav-num { font-family: var(--serif); font-size: 0.76rem; color: var(--gold-soft); min-width: 1.35rem; }',
  '@media (max-width: 640px) {',
  '  .region-nav-panel { right: auto; left: 0; min-width: 16rem; }',
  '  [dir="rtl"] .region-nav-panel { left: auto; right: 0; }',
  '}',
  ''
].join('\n');

function buildRegionDropdown(activeSlug, summaryLabel) {
  const label = summaryLabel || 'JURIS Regions';
  const items = ALL_REGIONS.map((r) => {
    const isCurrent = r.slug === activeSlug;
    const attrs = isCurrent ? ' class="is-current" aria-current="page"' : '';
    const safeLabel = r.label.replace(/&/g, '&amp;');
    return '              <li><a href="' + r.url + '"' + attrs + '><span class="region-nav-num">' + r.num + '</span><span>' + safeLabel + '</span></a></li>';
  }).join('\n');

  return [
    '<details class="region-nav">',
    '          <summary class="region-nav-trigger">' + label + ' <span class="region-nav-caret" aria-hidden="true">&#9662;</span></summary>',
    '          <nav class="region-nav-panel" aria-label="JURIS Regions">',
    '            <a class="region-nav-home" href="https://juris.earth/">JURIS Internatural (juris.earth)</a>',
    '            <span class="region-nav-divider" role="separator"></span>',
    '            <ol class="region-nav-list">',
    items,
    '            </ol>',
    '          </nav>',
    '        </details>'
  ].join('\n');
}

function buildLangSwitcher(region, activeCode) {
  if (!region.nativeEditions || region.nativeEditions.length === 0) return '';
  const links = [
    { code: 'en', name: 'English', href: '/' },
    ...region.nativeEditions.map((ed) => ({ code: ed.code, name: ed.name, href: '/' + ed.code + '/' })),
  ];
  const pills = links.map((l) => {
    const isActive = l.code === activeCode;
    return '          <a class="lang-pill' + (isActive ? ' is-active' : '') + '" href="' + l.href + '" hreflang="' + l.code + '" lang="' + l.code + '"' + (isActive ? ' aria-current="page"' : '') + '>' + l.name + '</a>';
  }).join('\n');
  return '\n        <nav class="lang-switch" aria-label="Language">\n' + pills + '\n        </nav>';
}

function buildHreflangTags(region) {
  const baseUrl = 'https://' + region.domain;
  const tags = [
    '  <link rel="alternate" hreflang="en" href="' + baseUrl + '/" />',
    ...(region.nativeEditions || []).map((ed) => '  <link rel="alternate" hreflang="' + ed.code + '" href="' + baseUrl + '/' + ed.code + '/" />'),
    '  <link rel="alternate" hreflang="x-default" href="' + baseUrl + '/" />',
  ];
  return tags.join('\n');
}

function renderEnglishPage(r) {
  const dropdown = buildRegionDropdown(r.slug, 'JURIS Regions');
  const langSwitch = buildLangSwitcher(r, 'en');
  const hreflangs = buildHreflangTags(r);
  const execParas = r.execSummary.map((p) => '        <p>' + p + '</p>').join('\n');
  const case1Paras = r.case1Body.map((p) => '        <p>' + p + '</p>').join('\n');
  const case2Paras = r.case2Body.map((p) => '        <p>' + p + '</p>').join('\n');
  const legItems = r.legislativeInstruments.map((i) => '              <li>' + i + '</li>').join('\n');
  const citItems = r.citations.map((c) => '          <li>' + c + '</li>').join('\n');

  return [
    '<!doctype html>',
    '<html lang="en">',
    '<head>',
    '  <meta charset="utf-8" />',
    '  <meta name="viewport" content="width=device-width, initial-scale=1" />',
    '  <title>' + r.title + '</title>',
    '  <meta name="description" content="' + r.description + '" />',
    '  <link rel="canonical" href="https://' + r.domain + '/" />',
    hreflangs,
    '  <meta name="theme-color" content="#0A2240" />',
    '  <meta name="color-scheme" content="light" />',
    '  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />',
    '  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png" />',
    '  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />',
    '  <link rel="manifest" href="/site.webmanifest" />',
    '  <meta property="og:type" content="website" />',
    '  <meta property="og:site_name" content="JURIS — Jurors\' United Referenda of Indigenous Sovereigns" />',
    '  <meta property="og:title" content="' + r.title + '" />',
    '  <meta property="og:description" content="' + r.description + '" />',
    '  <meta property="og:url" content="https://' + r.domain + '/" />',
    '  <meta property="og:locale" content="en_GB" />',
    '  <meta property="og:image" content="https://' + r.domain + '/assets/og-' + ogSlugForDomain(r.domain) + '.png" />',
    '  <meta property="og:image:type" content="image/png" />',
    '  <meta property="og:image:width" content="1200" />',
    '  <meta property="og:image:height" content="630" />',
    '  <meta property="og:image:alt" content="' + r.brandName + ' (' + r.domain + ') — Regional Chapter of JURIS, Jurors\' United Referenda of Indigenous Sovereigns" />',
    '  <meta name="twitter:card" content="summary_large_image" />',
    '  <meta name="twitter:title" content="' + r.title + '" />',
    '  <meta name="twitter:description" content="' + r.description + '" />',
    '  <meta name="twitter:image" content="https://' + r.domain + '/assets/og-' + ogSlugForDomain(r.domain) + '.png" />',
    '  <meta name="twitter:image:alt" content="' + r.brandName + ' (' + r.domain + ') — Regional Chapter of JURIS, Jurors\' United Referenda of Indigenous Sovereigns" />',
    '  <link rel="stylesheet" href="./styles.css" />',
    '</head>',
    '<body>',
    '  <a class="skip-link" href="#main">Skip to content</a>',
    '  <header class="site-header">',
    '    <div class="wrap header-inner">',
    '      <a class="header-brand" href="/" aria-label="' + r.brandName + ' home">',
    '        <img src="./assets/juris-emblem.svg" width="44" height="44" alt="" />',
    '        <span class="header-wordmark"><span class="header-wordmark-name">' + r.brandName + '</span><span class="header-wordmark-sub">' + r.brandSub + '</span></span>',
    '      </a>',
    '      <div class="header-controls">',
    '        ' + dropdown + langSwitch,
    '      </div>',
    '    </div>',
    '  </header>',
    '  <nav class="primary-nav" aria-label="Document sections">',
    '    <ul class="nav-list">',
    '      <li><a href="#executive">Executive Summary</a></li>',
    '      <li><a href="#case-1">Charters &amp; History</a></li>',
    '      <li><a href="#case-2">Historical Record</a></li>',
    '      <li><a href="#case-3">Trial by Jury</a></li>',
    '      <li><a href="#case-4">Two-Realm Law</a></li>',
    '      <li><a href="#case-5">Six Core Tenets</a></li>',
    '      <li><a href="#case-6">Trust &amp; Multi-DAO</a></li>',
    '      <li><a href="#claim">Court Claim</a></li>',
    '      <li><a href="#citations">Citations</a></li>',
    '      <li><a href="#historic-records">Historic Records</a></li>',
    '    </ul>',
    '  </nav>',
    '  <header class="page-head">',
    '    <div class="wrap">',
    '      <p class="eyebrow">' + r.eyebrow + '</p>',
    '      <h1>' + r.h1 + '</h1>',
    '      <p class="lead">' + r.lead + '</p>',
    '    </div>',
    '  </header>',
    '  <main id="main">',
    '    <div class="wrap page-body">',
    '      <dl class="meta-list">',
    '        <div><dt>Canonical Subdomain</dt><dd><code>' + r.domain + '</code></dd></div>',
    '        <div><dt>Founding Charter</dt><dd>' + r.charter + '</dd></div>',
    '        <div><dt>Summons Voice</dt><dd>' + r.voice + '</dd></div>',
    '        <div><dt>Languages</dt><dd>' + r.languagesLabel + '</dd></div>',
    '        <div><dt>Governance Model</dt><dd>Autonomous Regional DAO within the Ownerless JURIS Internatural Trust &middot; Open Source</dd></div>',
    '        <div><dt>Adjudication Method</dt><dd>Common Law Constitutional Trial by Jury in Independent Courts of Conscience</dd></div>',
    '      </dl>',
    '      <div class="note"><strong>Historical &amp; Civic Distinction:</strong> ' + r.distinction + '</div>',
    '      <nav class="toc" aria-label="Table of contents">',
    '        <p class="eyebrow">Contents</p>',
    '        <ol class="sub-list">',
    '          <li><a href="#executive">Executive Summary</a></li>',
    '          <li><a href="#case-1">' + r.case1Title + '</a></li>',
    '          <li><a href="#case-2">' + r.case2Title + '</a></li>',
    '          <li><a href="#case-3">3. Why Natural Law Trial by Jury Transcends Statutory Bottlenecks</a></li>',
    '          <li><a href="#case-4">4. Two-Realm Adjudication: Lawful Realm &amp; Legislative Realm</a></li>',
    '          <li><a href="#case-5">5. Satisfying the Six Core Tenets of Self-Determination</a></li>',
    '          <li><a href="#case-6">6. Ownerless Internatural Trust &amp; Multi-DAO Regional Governance</a></li>',
    '          <li><a href="#claim">Court of Conscience Jurisdictional Claim &amp; Notice of Adjudication</a></li>',
    '          <li><a href="#citations">Verified Sources &amp; Citations Bibliography</a></li>',
    '          <li><a href="#historic-records">Historic Records (Books, Watchlist &amp; Primary Sources)</a></li>',
    '        </ol>',
    '      </nav>',
    '      <section class="section" id="executive">',
    '        <p class="eyebrow">Overview</p>',
    '        <h2>Executive Summary</h2>',
    execParas,
    '      </section>',
    '      <figure class="divider" aria-hidden="true"><img src="./assets/juris-divider.svg" alt="" width="360" height="24" /></figure>',
    '      <section class="section" id="case-1">',
    '        <p class="eyebrow">Constitutional Foundation</p>',
    '        <h2>' + r.case1Title + '</h2>',
    case1Paras,
    '      </section>',
    '      <figure class="divider" aria-hidden="true"><img src="./assets/juris-divider.svg" alt="" width="360" height="24" /></figure>',
    '      <section class="section" id="case-2">',
    '        <p class="eyebrow">Documented Record</p>',
    '        <h2>' + r.case2Title + '</h2>',
    case2Paras,
    '      </section>',
    '      <figure class="divider" aria-hidden="true"><img src="./assets/juris-divider.svg" alt="" width="360" height="24" /></figure>',
    '      <section class="section" id="case-3">',
    '        <p class="eyebrow">Lawful Adjudication</p>',
    '        <h2>3. Why Natural Law Trial by Jury Transcends Statutory Bottlenecks</h2>',
    '        <p>Across history, centralist parliaments and executive courts have repeatedly used unilateral statutes to veto, delay, or criminalise peaceful petitions for self-determination. Statutory referenda remain vulnerable whenever the very state whose jurisdiction is in question claims exclusive authority to permit, frame, or invalidate the result. In JURIS, the referendum sets the scope of the jurisdiction, and twelve equals drawn impartially from the jurisdiction\'s pool of peers hear and determine the claim.</p>',
    '        <p>JURIS resolves this structural impasse by restoring <strong>Common Law Constitutional Trial by Jury</strong>, documented in the timeless principles of Natural Law, as set out in Lysander Spooner&rsquo;s <em>An Essay on the Trial by Jury</em> (1852) and Kenn d&rsquo;Oudney&rsquo;s <em>Democracy Defined</em>:</p>',
    '        <ol class="numbered-pillars">',
    '          <li><strong>Impartial Selection from the Pool of Peers:</strong> Twelve equals drawn impartially from the jurisdiction\'s pool of peers, free from state, corporate, or partisan selection.</li>',
    '          <li><strong>Judging Both Fact and Law:</strong> The jury determines not only the historical and present facts, but also the lawfulness and justice of any statute or decree claimed against the people.</li>',
    '          <li><strong>Unanimous Conscience:</strong> No verdict stands unless all twelve equals agree freely in conscience — preventing factional majoritarianism and protecting every minority.</li>',
    '          <li><strong>Independence from State Interference:</strong> Courts of Conscience operate openly, transparently, and independently of any executive or statutory hierarchy, challenging institutional fraud inflicted on tribes, clans, and natural regions.</li>',
    '        </ol>',
    '      </section>',
    '      <figure class="divider" aria-hidden="true"><img src="./assets/juris-divider.svg" alt="" width="360" height="24" /></figure>',
    '      <section class="section" id="case-4">',
    '        <p class="eyebrow">Jurisdictional Architecture</p>',
    '        <h2>4. Two-Realm Adjudication: Lawful Realm &amp; Legislative Realm</h2>',
    '        <p>JURIS places both realms in their rightful order so that every claim is verified simultaneously under Natural Law and documented international law:</p>',
    '        <div class="table-wrap">',
    '          <table>',
    '            <thead><tr><th>Dimension</th><th>Lawful Realm (Primary)</th><th>Legislative Realm (Corroborative)</th></tr></thead>',
    '            <tbody>',
    '              <tr><td><strong>Source of Authority</strong></td><td>Natural Law, Common Law, ancestral charters (' + r.charter + '), and the inherent conscience of living men and women.</td><td>Treaties, constitutions, and international covenants recognised by states.</td></tr>',
    '              <tr><td><strong>Key Instruments</strong></td><td>Unbroken native customary law; Lysander Spooner (1852); <em>Democracy Defined</em>; open evidentiary records.</td><td><ul class="sub-list">\n' + legItems + '\n                  </ul></td></tr>',
    '              <tr><td><strong>Deciding Body</strong></td><td>Independent JURIS Court of Conscience — twelve equals drawn impartially from the jurisdiction\'s pool of peers, unanimous.</td><td>International monitoring, UN human-rights bodies, regional courts, and diplomatic record.</td></tr>',
    '              <tr><td><strong>Remedy</strong></td><td>Lawful declaratory verdict restoring jurisdiction of Natural Law and exposing institutional fraud.</td><td>Formal notice placed on the public international record under ICCPR/ICESCR Common Article 1 and UNDRIP.</td></tr>',
    '            </tbody>',
    '          </table>',
    '        </div>',
    '      </section>',
    '      <figure class="divider" aria-hidden="true"><img src="./assets/juris-divider.svg" alt="" width="360" height="24" /></figure>',
    '      <section class="section" id="case-5">',
    '        <p class="eyebrow">International Law &amp; UN Tenets</p>',
    '        <h2>5. Satisfying the Six Core Tenets of Self-Determination</h2>',
    '        <p>Consistent with JURIS Internatural&rsquo;s <a href="https://juris.earth/right-to-self-determination/">Right to Self-Determination</a> framework (UN Charter Articles 1(2) and 55; ICCPR &amp; ICESCR Common Article 1), ' + r.h1 + ' is evaluated against all <strong>six Core Tenets of Self-Determination</strong>:</p>',
    '        <div class="pillar-grid">',
    '          <div class="pillar-item"><h3>1. A Defined Territory</h3><p>' + r.tenets.definedTerritory + '</p></div>',
    '          <div class="pillar-item"><h3>2. Precedent of Historical Rule</h3><p>' + r.tenets.historicalRule + '</p></div>',
    '          <div class="pillar-item"><h3>3. The Ability to Govern</h3><p>' + r.tenets.abilityToGovern + '</p></div>',
    '          <div class="pillar-item"><h3>4. Distinct Identity</h3><p>' + r.tenets.distinctIdentity + '</p></div>',
    '          <div class="pillar-item"><h3>5. Popular Support</h3><p>' + r.tenets.popularSupport + '</p></div>',
    '          <div class="pillar-item"><h3>6. Extreme Circumstances</h3><p>' + r.tenets.extremeCircumstances + '</p></div>',
    '        </div>',
    '      </section>',
    '      <figure class="divider" aria-hidden="true"><img src="./assets/juris-divider.svg" alt="" width="360" height="24" /></figure>',
    '      <section class="section" id="case-6">',
    '        <p class="eyebrow">Governance &amp; Open Source</p>',
    '        <h2>6. Ownerless Internatural Trust &amp; Multi-DAO Regional Governance</h2>',
    '        <p><strong>JURIS Internatural</strong> is structured as an <strong>ownerless, distributed Internatural Trust</strong> held for the benefit of all living souls on the earth. Nobody can own it, capture it, or sell it. Its architecture rests on fixed Natural Law base rules, independent nodes and Courts of Conscience, Trial by Jury consensus, open and verifiable public records, and a built-in sunset once lawful jurisdiction is restored to the people.</p>',
    '        <p>Under this multi-DAO model, <strong>' + r.brandName + '</strong> operates as its own autonomous regional DAO — and any region, valley, clan, or natural community may form <strong>more than one autonomous DAO</strong> where local self-governance calls for it. All JURIS charters, templates, and website code are published <strong>Open Source</strong> — free to utilise, copy, adapt, host independently, and hand over to local stewards.</p>',
    '      </section>',
    '      <figure class="divider" aria-hidden="true"><img src="./assets/juris-divider.svg" alt="" width="360" height="24" /></figure>',
    '      <section class="section" id="claim">',
    '        <p class="eyebrow">Formal Notice</p>',
    '        <h2>Court of Conscience Jurisdictional Claim &amp; Notice of Adjudication</h2>',
    '        <div class="panel">',
    '          <h3>Before an Independent JURIS Court of Conscience (Twelve Equals Drawn Impartially from the Jurisdiction\'s Pool of Peers)</h3>',
    '          <p><strong>Claimant:</strong> The living Indigenous people of ' + r.h1 + ', standing in their own unbroken natural right and ancestral charter (' + r.charter + ').</p>',
    '          <p><strong>Nature of Proceeding:</strong> Referendum for Jurisdiction of Natural Law for Indigenous People, adjudicated simultaneously in the Lawful Realm (Natural Law, Common Law, Constitution) and the Legislative Realm (UN Charter Arts. 1(2) &amp; 55, ICCPR/ICESCR Common Art. 1, UNDRIP) by Authentic Trial by Jury.</p>',
    '          <p><strong>Relief Sought:</strong> (1) Open evidentiary examination of the historical charters, unconsented statutory impositions, and documented grievances set out in this Regional Case; (2) unanimous jury determination of whether the six Core Tenets of Self-Determination are satisfied; and (3) public recording of the jury&rsquo;s lawful verdict in the open JURIS archive without coercion or partisan control.</p>',
    '        </div>',
    '      </section>',
    '      <figure class="divider" aria-hidden="true"><img src="./assets/juris-divider.svg" alt="" width="360" height="24" /></figure>',
    '      <section class="section" id="citations">',
    '        <p class="eyebrow">Verification</p>',
    '        <h2>Verified Sources &amp; Citations Bibliography</h2>',
    '        <div class="source-block"><ul class="sub-list">\n' + citItems + '\n          </ul></div>',
    '      </section>',
    '    </div>',
    '    <section class="learning-section" id="historic-records" aria-labelledby="historic-records-heading">',
    '      <div class="wrap">',
    '        <p class="eyebrow">Reading &amp; Watchlist</p>',
    '        <h2 id="historic-records-heading">Historic Records</h2>',
    '        <p>Verified books, documentaries, and primary historical records are being curated for this chapter, so that every reader may examine the claims and the wrongs done to this people from the original sources. This section will be populated as soon as the regional reading and watchlist is reviewed and approved.</p>',
    '        <div class="learning-grid">',
    '          <div class="learning-card"><h3>Books</h3><p>Verified histories, legal treatises, and scholarship.</p><ul class="resource-list"><li>Being curated<span class="resource-meta">Forthcoming</span></li></ul></div>',
    '          <div class="learning-card"><h3>Watchlist</h3><p>Documentaries, lectures, and recorded testimony.</p><ul class="resource-list"><li>Being curated<span class="resource-meta">Forthcoming</span></li></ul></div>',
    '          <div class="learning-card"><h3>Primary Sources</h3><p>Charters, treaties, archives, and original records online.</p><ul class="resource-list"><li>Being curated<span class="resource-meta">Forthcoming</span></li></ul></div>',
    '        </div>',
    '      </div>',
    '    </section>',
    '  </main>',
    '  <footer class="site-footer">',
    '    <div class="wrap">',
    '      <div class="footer-grid">',
    '        <div><p class="footer-heading">' + r.h1 + '</p><p>Standalone regional seat of JURIS Internatural for ' + r.h1 + ' &mdash; advancing Natural Law self-determination by Authentic Trial by Jury in Courts of Conscience. Open Source &mdash; free to utilise, copy, adapt, and deploy.</p></div>',
    '        <div><p class="footer-heading">JURIS Internatural</p><ul class="footer-links"><li><a href="https://juris.earth/">JURIS Home (juris.earth)</a></li><li><a href="https://juris.earth/trial-by-jury/">Trial by Jury</a></li><li><a href="https://juris.earth/right-to-self-determination/">Right to Self-Determination</a></li><li><a href="https://juris.earth/courts-of-conscience/">Courts of Conscience</a></li><li><a href="https://juris.earth/juris-regions/">All 17 JURIS Regions</a></li><li><a href="https://juris.earth/about/">About &amp; Multi-DAO Trust</a></li></ul></div>',
    '      </div>',
    '      <p class="fineprint">JURIS Internatural &middot; Ownerless Distributed Internatural Trust &middot; Open Source &middot; Sacred Geometry Civic Edition</p>',
    '    </div>',
    '  </footer>',
    '</body>',
    '</html>',
    ''
  ].join('\n');
}

function renderNativePage(r, ed) {
  const dropdown = buildRegionDropdown(r.slug, ed.regionsLabel || 'JURIS Regions');
  const langSwitch = buildLangSwitcher(r, ed.code);
  const hreflangs = buildHreflangTags(r);
  const dirAttr = ed.dir === 'rtl' ? ' dir="rtl"' : '';

  return [
    '<!doctype html>',
    '<html lang="' + ed.code + '"' + dirAttr + '>',
    '<head>',
    '  <meta charset="utf-8" />',
    '  <meta name="viewport" content="width=device-width, initial-scale=1" />',
    '  <title>' + ed.title + '</title>',
    '  <meta name="description" content="' + ed.description + '" />',
    '  <link rel="canonical" href="https://' + r.domain + '/' + ed.code + '/" />',
    hreflangs,
    '  <meta name="theme-color" content="#0A2240" />',
    '  <meta name="color-scheme" content="light" />',
    '  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />',
    '  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png" />',
    '  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />',
    '  <link rel="manifest" href="/site.webmanifest" />',
    '  <meta property="og:type" content="website" />',
    '  <meta property="og:site_name" content="JURIS — Jurors\' United Referenda of Indigenous Sovereigns" />',
    '  <meta property="og:title" content="' + ed.title + '" />',
    '  <meta property="og:description" content="' + ed.description + '" />',
    '  <meta property="og:url" content="https://' + r.domain + '/' + ed.code + '/" />',
    '  <meta property="og:locale" content="' + (OG_LOCALE_MAP[ed.code] || 'en_GB') + '" />',
    '  <meta property="og:image" content="https://' + r.domain + '/assets/og-' + ogSlugForDomain(r.domain) + '.png" />',
    '  <meta property="og:image:type" content="image/png" />',
    '  <meta property="og:image:width" content="1200" />',
    '  <meta property="og:image:height" content="630" />',
    '  <meta property="og:image:alt" content="' + r.brandName + ' (' + r.domain + ') — Regional Chapter of JURIS, Jurors\' United Referenda of Indigenous Sovereigns" />',
    '  <meta name="twitter:card" content="summary_large_image" />',
    '  <meta name="twitter:title" content="' + ed.title + '" />',
    '  <meta name="twitter:description" content="' + ed.description + '" />',
    '  <meta name="twitter:image" content="https://' + r.domain + '/assets/og-' + ogSlugForDomain(r.domain) + '.png" />',
    '  <meta name="twitter:image:alt" content="' + r.brandName + ' (' + r.domain + ') — Regional Chapter of JURIS, Jurors\' United Referenda of Indigenous Sovereigns" />',
    '  <link rel="stylesheet" href="../styles.css" />',
    '</head>',
    '<body>',
    '  <a class="skip-link" href="#main">Skip to content</a>',
    '  <header class="site-header">',
    '    <div class="wrap header-inner">',
    '      <a class="header-brand" href="/' + ed.code + '/" aria-label="' + ed.brandName + '">',
    '        <img src="../assets/juris-emblem.svg" width="44" height="44" alt="" />',
    '        <span class="header-wordmark"><span class="header-wordmark-name">' + ed.brandName + '</span><span class="header-wordmark-sub">' + ed.brandSub + '</span></span>',
    '      </a>',
    '      <div class="header-controls">',
    '        ' + dropdown + langSwitch,
    '      </div>',
    '    </div>',
    '  </header>',
    '  <nav class="primary-nav" aria-label="Sections">',
    '    <ul class="nav-list">',
    '      <li><a href="#executive">' + ed.navLabels.exec + '</a></li>',
    '      <li><a href="#charters">' + ed.navLabels.charters + '</a></li>',
    '      <li><a href="#jury">' + ed.navLabels.jury + '</a></li>',
    '      <li><a href="#tenets">' + ed.navLabels.tenets + '</a></li>',
    '      <li><a href="#historic-records">' + ed.navLabels.records + '</a></li>',
    '    </ul>',
    '  </nav>',
    '  <header class="page-head">',
    '    <div class="wrap">',
    '      <p class="eyebrow">' + ed.eyebrow + '</p>',
    '      <h1>' + ed.h1 + '</h1>',
    '      <p class="lead">' + ed.lead + '</p>',
    '    </div>',
    '  </header>',
    '  <main id="main">',
    '    <div class="wrap page-body">',
    '      <div class="note">' + ed.noteEn + ' <a href="/">English Edition &rarr;</a></div>',
    '      <section class="section" id="executive"><h2>' + ed.execHeading + '</h2><p>' + ed.execBody + '</p></section>',
    '      <figure class="divider" aria-hidden="true"><img src="../assets/juris-divider.svg" alt="" width="360" height="24" /></figure>',
    '      <section class="section" id="charters"><h2>' + ed.chartersHeading + '</h2><p>' + ed.chartersBody + '</p></section>',
    '      <figure class="divider" aria-hidden="true"><img src="../assets/juris-divider.svg" alt="" width="360" height="24" /></figure>',
    '      <section class="section" id="jury"><h2>' + ed.juryHeading + '</h2><p>' + ed.juryBody + '</p></section>',
    '      <figure class="divider" aria-hidden="true"><img src="../assets/juris-divider.svg" alt="" width="360" height="24" /></figure>',
    '      <section class="section" id="tenets"><h2>' + ed.tenetsHeading + '</h2><p>' + ed.tenetsIntro + '</p></section>',
    '    </div>',
    '    <section class="learning-section" id="historic-records" aria-labelledby="historic-records-heading">',
    '      <div class="wrap">',
    '        <p class="eyebrow">' + ed.recordsEyebrow + '</p>',
    '        <h2 id="historic-records-heading">' + ed.recordsHeading + '</h2>',
    '        <p>' + ed.recordsBody + '</p>',
    '        <div class="learning-grid">',
    '          <div class="learning-card"><h3>' + ed.cards[0] + '</h3><ul class="resource-list"><li>' + ed.cardPending + '<span class="resource-meta">JURIS</span></li></ul></div>',
    '          <div class="learning-card"><h3>' + ed.cards[1] + '</h3><ul class="resource-list"><li>' + ed.cardPending + '<span class="resource-meta">JURIS</span></li></ul></div>',
    '          <div class="learning-card"><h3>' + ed.cards[2] + '</h3><ul class="resource-list"><li>' + ed.cardPending + '<span class="resource-meta">JURIS</span></li></ul></div>',
    '        </div>',
    '      </div>',
    '    </section>',
    '  </main>',
    '  <footer class="site-footer">',
    '    <div class="wrap">',
    '      <div class="footer-grid">',
    '        <div><p class="footer-heading">' + ed.brandName + '</p><p>' + ed.lead + '</p></div>',
    '        <div><p class="footer-heading">JURIS Internatural</p><ul class="footer-links"><li><a href="https://juris.earth/">JURIS Home (juris.earth)</a></li><li><a href="/">English Edition</a></li><li><a href="https://juris.earth/juris-regions/">All 17 JURIS Regions</a></li></ul></div>',
    '      </div>',
    '      <p class="fineprint">JURIS Internatural &middot; Open Source</p>',
    '    </div>',
    '  </footer>',
    '</body>',
    '</html>',
    ''
  ].join('\n');
}

const baseCssPath = path.join(root, 'nations/17-panjab/site/styles.css');
let baseCss = fs.readFileSync(baseCssPath, 'utf8');
const markerIdx = baseCss.indexOf(REGION_NAV_MARKER);
if (markerIdx !== -1) {
  baseCss = baseCss.slice(0, markerIdx).trimEnd() + '\n';
}
const unifiedCss = baseCss.trimEnd() + '\n' + REGION_NAV_CSS;

const headersContent = fs.readFileSync(path.join(root, 'nations/17-panjab/site/_headers'), 'utf8');
const emblemSvg = fs.readFileSync(path.join(root, 'public/assets/juris-emblem.svg'));
const dividerSvg = fs.readFileSync(path.join(root, 'public/assets/juris-divider.svg'));
const faviconSvg = fs.readFileSync(path.join(root, 'public/favicon.svg'));

const upgradedRegions = [...regionsPart1, ...regionsPart2];
let writtenFiles = 0;

for (const r of upgradedRegions) {
  const siteDir = path.join(root, 'nations', r.dir, 'site');
  fs.mkdirSync(path.join(siteDir, 'assets'), { recursive: true });
  fs.writeFileSync(path.join(siteDir, 'styles.css'), unifiedCss);
  fs.writeFileSync(path.join(siteDir, '_headers'), headersContent);
  fs.writeFileSync(path.join(siteDir, 'favicon.svg'), faviconSvg);
  fs.writeFileSync(path.join(siteDir, 'assets/juris-emblem.svg'), emblemSvg);
  fs.writeFileSync(path.join(siteDir, 'assets/juris-divider.svg'), dividerSvg);
  fs.writeFileSync(path.join(siteDir, 'index.html'), renderEnglishPage(r));
  writtenFiles++;

  for (const ed of r.nativeEditions || []) {
    const langDir = path.join(siteDir, ed.code);
    fs.mkdirSync(langDir, { recursive: true });
    fs.writeFileSync(path.join(langDir, 'index.html'), renderNativePage(r, ed));
    writtenFiles++;
  }
}

const existingPatches = [
  { dir: '09-catalunya', slug: 'catalunya', pages: [['index.html', 'JURIS Regions'], ['ca/index.html', 'JURIS Regions']] },
  { dir: '16-theholyland', slug: 'theholyland', pages: [['index.html', 'JURIS Regions'], ['ar/index.html', 'أقاليم JURIS'], ['he/index.html', 'אזורי JURIS']] },
  { dir: '17-panjab', slug: 'panjab', pages: [['index.html', 'JURIS Regions'], ['pa/index.html', 'JURIS ਖੇਤਰ']] },
];

for (const item of existingPatches) {
  const siteDir = path.join(root, 'nations', item.dir, 'site');
  fs.writeFileSync(path.join(siteDir, 'styles.css'), unifiedCss);
  for (const [relPath, label] of item.pages) {
    const fullPath = path.join(siteDir, relPath);
    let html = fs.readFileSync(fullPath, 'utf8');
    const dropdown = buildRegionDropdown(item.slug, label);
    if (/<a class="header-return"[^>]*>[\s\S]*?<\/a>/.test(html)) {
      html = html.replace(/<a class="header-return"[^>]*>[\s\S]*?<\/a>/, dropdown);
    } else if (/<details class="region-nav">[\s\S]*?<\/details>/.test(html)) {
      html = html.replace(/<details class="region-nav">[\s\S]*?<\/details>/, dropdown);
    } else {
      throw new Error('Could not find header-return or region-nav in ' + fullPath);
    }
    fs.writeFileSync(fullPath, html);
    writtenFiles++;
  }
}

console.log('Successfully generated/patched HTML pages:', writtenFiles);

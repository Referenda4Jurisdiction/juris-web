import fs from 'node:fs';
import path from 'node:path';
import { REGIONS_PART_1 } from './remaining-regions-data-part1.mjs';
import { REGIONS_PART_2 } from './remaining-regions-data-part2.mjs';
import { REGIONS_PART_3 } from './remaining-regions-data-part3.mjs';
import { REGIONS_PART_4 } from './remaining-regions-data-part4.mjs';
import { installPolishGuard } from './subdomain-mobile-polish.mjs';

installPolishGuard();

const REPO = path.resolve(import.meta.dirname, '..');

const ALL_18_NAV = [
  { num: '01', name: 'Alba (Scotland)', url: 'https://alba.juris.earth/', slug: 'alba' },
  { num: '02', name: 'England', url: 'https://england.juris.earth/', slug: 'england' },
  { num: '03', name: 'Éire (Ireland)', url: 'https://eire.juris.earth/', slug: 'eire' },
  { num: '04', name: 'Cymru (Wales)', url: 'https://cymru.juris.earth/', slug: 'cymru' },
  { num: '05', name: 'Kernow (Cornwall)', url: 'https://kernow.juris.earth/', slug: 'kernow' },
  { num: '06', name: 'Ellan Vannin (Isle of Man)', url: 'https://mannin.juris.earth/', slug: 'mannin' },
  { num: '07', name: 'Breizh (Brittany)', url: 'https://breizh.juris.earth/', slug: 'breizh' },
  { num: '08', name: 'Euskal Herria (Basque Country)', url: 'https://euskal-herria.juris.earth/', slug: 'euskal-herria' },
  { num: '09', name: 'Catalunya &amp; València', url: 'https://catalunya.juris.earth/', slug: 'catalunya' },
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

function escAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function extractBrandAnchor(siteIndexPath, fallbackName, fallbackSub) {
  try {
    const html = fs.readFileSync(siteIndexPath, 'utf8');
    const m = html.match(/<a class="header-brand"[\s\S]*?<\/a>/);
    if (m) return m[0];
  } catch {}
  return [
    '<a class="header-brand" href="/" aria-label="' + escAttr(fallbackName) + ' home">',
    '        <img src="/assets/juris-emblem.svg" width="44" height="44" alt="" />',
    '        <span class="header-wordmark"><span class="header-wordmark-name">' + fallbackName + '</span><span class="header-wordmark-sub">' + fallbackSub + '</span></span>',
    '      </a>'
  ].join('\n');
}

function renderRegionDropdown(currentSlug) {
  const items = ALL_18_NAV.map(r => {
    const cur = r.slug === currentSlug ? ' class="is-current" aria-current="page"' : '';
    return '              <li><a href="' + r.url + '"' + cur + '><span class="region-nav-num">' + r.num + '</span><span>' + r.name + '</span></a></li>';
  }).join('\n');
  return [
    '        <details class="region-nav">',
    '          <summary class="region-nav-trigger">JURIS Regions <span class="region-nav-caret" aria-hidden="true">&#9662;</span></summary>',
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

function renderLangSwitch(langs, activeCode, pageSlug) {
  if (!langs || langs.length <= 1) return '';
  const links = langs.map(l => {
    const href = l.pathPrefix + '/' + pageSlug + '/';
    const active = l.code === activeCode ? ' class="is-active" aria-current="page"' : '';
    return '          <a href="' + href + '"' + active + '>' + l.label + '</a>';
  }).join('\n');
  return [
    '        <nav class="lang-switch" aria-label="Language">',
    links,
    '        </nav>'
  ].join('\n');
}

function renderSections(sections) {
  return sections.map(sec => {
    const paras = sec.paragraphs.map(p => '<p>' + p + '</p>').join('\n');
    let tableHtml = '';
    if (sec.table) {
      const ths = sec.table.headers.map(h => '<th>' + h + '</th>').join('');
      const trs = sec.table.rows.map(row => '<tr>' + row.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('');
      tableHtml = '\n<div class="arms-table-wrap"><table class="arms-table"><thead><tr>' + ths + '</tr></thead><tbody>' + trs + '</tbody></table></div>';
    }
    return '<hr class="arms-rule" />\n<h2 id="' + sec.id + '">' + sec.heading + '</h2>\n' + paras + tableHtml;
  }).join('\n');
}

function renderPillarPage({ region, langObj, content, kind, brandAnchor }) {
  const isArms = kind === 'arms';
  const pageSlug = isArms ? 'right-to-bear-arms' : 'private-trust-law';
  const otherSlug = isArms ? 'private-trust-law' : 'right-to-bear-arms';
  const pageData = isArms ? content.armsPage : content.trustPage;
  const selfNavLabel = isArms ? content.armsNavLabel : content.trustNavLabel;
  const otherNavLabel = isArms ? content.trustNavLabel : content.armsNavLabel;
  const homeHref = langObj.pathPrefix ? langObj.pathPrefix + '/' : '/';
  const selfHref = langObj.pathPrefix + '/' + pageSlug + '/';
  const otherHref = langObj.pathPrefix + '/' + otherSlug + '/';
  const canonicalUrl = 'https://' + region.host + selfHref;
  const ogImg = 'https://' + region.host + '/assets/og-' + region.ogSlug + '.png';
  const dirAttr = langObj.dir === 'rtl' ? ' dir="rtl"' : '';

  const masterUrl = isArms ? 'https://arms.juris.earth/' : 'https://trust.juris.earth/';
  const masterLabel = isArms
    ? '&uarr; Master Pillar: The Right to Bear Arms (arms.juris.earth)'
    : '&uarr; Master Pillar: Private Trust Law (trust.juris.earth)';
  const otherMasterUrl = isArms ? 'https://trust.juris.earth/' : 'https://arms.juris.earth/';
  const otherMasterLabel = isArms
    ? 'Private Trust Law (trust.juris.earth) &rarr;'
    : 'The Right to Bear Arms (arms.juris.earth) &rarr;';

  const langSwitchHtml = renderLangSwitch(region.langs, langObj.code, pageSlug);
  const brandForLang = brandAnchor.replace(/href="\/"/, 'href="' + homeHref + '"');

  return [
    '<!doctype html>',
    '<html lang="' + langObj.code + '"' + dirAttr + '>',
    '<head>',
    '  <meta charset="utf-8" />',
    '  <meta name="viewport" content="width=device-width, initial-scale=1" />',
    '  <title>' + escAttr(pageData.title) + '</title>',
    '  <meta name="description" content="' + escAttr(pageData.desc) + '" />',
    '  <meta name="theme-color" content="#0A2240" />',
    '  <meta name="color-scheme" content="light" />',
    '  <link rel="canonical" href="' + canonicalUrl + '" />',
    '  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />',
    '  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png" />',
    '  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />',
    '  <link rel="manifest" href="/site.webmanifest" />',
    '  <meta property="og:type" content="article" />',
    '  <meta property="og:site_name" content="JURIS — Jurors\' United Referenda of Indigenous Sovereigns" />',
    '  <meta property="og:title" content="' + escAttr(pageData.title) + '" />',
    '  <meta property="og:description" content="' + escAttr(pageData.desc) + '" />',
    '  <meta property="og:url" content="' + canonicalUrl + '" />',
    '  <meta property="og:locale" content="' + langObj.locale + '" />',
    '  <meta property="og:image" content="' + ogImg + '" />',
    '  <meta property="og:image:type" content="image/png" />',
    '  <meta property="og:image:width" content="1200" />',
    '  <meta property="og:image:height" content="630" />',
    '  <meta property="og:image:alt" content="' + escAttr(pageData.title) + '" />',
    '  <meta name="twitter:card" content="summary_large_image" />',
    '  <meta name="twitter:title" content="' + escAttr(pageData.title) + '" />',
    '  <meta name="twitter:description" content="' + escAttr(pageData.desc) + '" />',
    '  <meta name="twitter:image" content="' + ogImg + '" />',
    '  <meta name="twitter:image:alt" content="' + escAttr(pageData.title) + '" />',
    '  <link rel="stylesheet" href="/styles.css" />',
    '</head>',
    '<body>',
    '  <a class="skip-link" href="#main">Skip to content</a>',
    '  <header class="site-header">',
    '    <div class="wrap header-inner">',
    '      ' + brandForLang,
    '      <div class="header-controls">',
    renderRegionDropdown(region.slug),
    langSwitchHtml,
    '      </div>',
    '    </div>',
    '  </header>',
    '  <nav class="primary-nav" aria-label="Primary sections">',
    '    <ul class="nav-list">',
    '      <li><a href="' + homeHref + '">' + region.nameEn + '</a></li>',
    '      <li><a href="https://juris.earth/trial-by-jury/">Trial by Jury</a></li>',
    '      <li><a href="' + langObj.pathPrefix + '/right-to-bear-arms/"' + (isArms ? ' aria-current="page"' : '') + '>' + content.armsNavLabel + '</a></li>',
    '      <li><a href="' + langObj.pathPrefix + '/private-trust-law/"' + (!isArms ? ' aria-current="page"' : '') + '>' + content.trustNavLabel + '</a></li>',
    '    </ul>',
    '  </nav>',
    '  <header class="page-head">',
    '    <div class="wrap">',
    '      <nav class="arms-breadcrumb" aria-label="Breadcrumb">',
    '        <a href="' + homeHref + '">' + region.nameEn + '</a>',
    '        <span aria-hidden="true">&rarr;</span>',
    '        <strong>' + selfNavLabel + '</strong>',
    '      </nav>',
    '      <p class="eyebrow">' + pageData.eyebrow + '</p>',
    '      <h1>' + pageData.h1 + '</h1>',
    '      <div class="arms-upward-bar">',
    '        <a href="' + masterUrl + '">' + masterLabel + '</a>',
    '        <a href="' + otherHref + '">' + otherNavLabel + ' (' + region.nameEn + ') &rarr;</a>',
    '        <a href="' + otherMasterUrl + '">' + otherMasterLabel + '</a>',
    '        <a href="https://juris.earth/trial-by-jury/">Authentic Trial by Jury (juris.earth) &rarr;</a>',
    '        <a href="' + homeHref + '">&larr; ' + region.nameEn + '</a>',
    '      </div>',
    '    </div>',
    '  </header>',
    '  <main id="main">',
    '    <div class="wrap page-body">',
    '      <article class="arms-article">',
    '<p class="lead"><em>' + pageData.lead + '</em></p>',
    renderSections(pageData.sections),
    '      </article>',
    '    </div>',
    '  </main>',
    '  <footer class="site-footer">',
    '    <div class="wrap">',
    '      <div class="footer-grid">',
    '        <div>',
    '          <p class="footer-heading">' + region.nameEn + '</p>',
    '          <ul class="footer-links">',
    '            <li><a href="' + homeHref + '">' + region.nameEn + ' Home</a></li>',
    '            <li><a href="' + langObj.pathPrefix + '/right-to-bear-arms/">' + content.armsNavLabel + '</a></li>',
    '            <li><a href="' + langObj.pathPrefix + '/private-trust-law/">' + content.trustNavLabel + '</a></li>',
    '          </ul>',
    '        </div>',
    '        <div>',
    '          <p class="footer-heading">JURIS Internatural</p>',
    '          <ul class="footer-links">',
    '            <li><a href="https://juris.earth/">JURIS Home (juris.earth)</a></li>',
    '            <li><a href="https://arms.juris.earth/">The Right to Bear Arms (arms.juris.earth)</a></li>',
    '            <li><a href="https://juris.earth/trial-by-jury/">Authentic Trial by Jury</a></li>',
    '            <li><a href="https://juris.earth/right-to-self-determination/">Right to Self-Determination</a></li>',
    '            <li><a href="https://juris.earth/courts-of-conscience/">Courts of Conscience</a></li>',
    '            <li><a href="https://trust.juris.earth/">Private Trust Law (trust.juris.earth)</a></li>',
    '            <li><a href="https://juris.earth/juris-regions/">All 18 JURIS Regions</a></li>',
    '            <li><a href="https://juris.earth/about/">About JURIS</a></li>',
    '            <li><a href="https://juris.earth/contact/">Contact</a></li>',
    '          </ul>',
    '        </div>',
    '      </div>',
    '        <nav class="footer-laws" aria-label="The Three Main Laws under One Common Law">',
    '          <p class="footer-laws-label">The Three Main Laws</p>',
    '          <ul class="footer-laws-list">',
    '            <li><a href="https://juris.earth/commonlaw/">One Common Law</a></li>',
    '            <li><a href="https://juris.earth/trial-by-jury/">Authentic Trial by Jury</a></li>',
    '            <li><a href="https://arms.juris.earth/"' + (isArms ? ' aria-current="page"' : '') + '>The Right to Bear Arms</a></li>',
    '            <li><a href="https://trust.juris.earth/"' + (!isArms ? ' aria-current="page"' : '') + '>Private Trust Law</a></li>',
    '          </ul>',
    '        </nav>',
    '      <p class="fineprint">JURIS Internatural &middot; Jurors&rsquo; United Referenda of Indigenous Sovereigns &middot; Ownerless Distributed Internatural Trust &middot; Open Source &middot; Sacred Geometry Civic Edition</p>',
    '    </div>',
    '  </footer>',
    '</body>',
    '</html>',
    ''
  ].join('\n');
}

function injectHomepagePillarLinksAndCards(filePath, pathPrefix, content) {
  if (!fs.existsSync(filePath)) {
    console.warn('Missing homepage:', filePath);
    return false;
  }
  let html = fs.readFileSync(filePath, 'utf8');

  const navBlock = [
    '          <!-- PILLAR-NAV-LINKS:START -->',
    '      <li><a href="' + pathPrefix + '/right-to-bear-arms/">' + content.armsNavLabel + '</a></li>',
    '      <li><a href="' + pathPrefix + '/private-trust-law/">' + content.trustNavLabel + '</a></li>',
    '      <!-- PILLAR-NAV-LINKS:END -->'
  ].join('\n');

  if (html.includes('<!-- PILLAR-NAV-LINKS:START -->')) {
    html = html.replace(/<!-- PILLAR-NAV-LINKS:START -->[\s\S]*?<!-- PILLAR-NAV-LINKS:END -->/, navBlock.trim());
  } else {
    html = html.replace(/(<nav class="primary-nav"[\s\S]*?<ul class="nav-list">[\s\S]*?)(    <\/ul>)/, '$1' + navBlock + '\n$2');
  }

  const armsCard = [
    '      <!-- ARMS-SUMMARY-CARD:START -->',
    '      <section class="arms-summary-card" aria-labelledby="arms-pillar-heading">',
    '        <p class="arms-summary-eyebrow">' + content.armsCard.eyebrow + '</p>',
    '        <h2 id="arms-pillar-heading">' + content.armsCard.heading + '</h2>',
    '        <p>' + content.armsCard.body + '</p>',
    '        <div class="arms-summary-actions">',
    '          <a class="arms-btn" href="' + pathPrefix + '/right-to-bear-arms/">' + content.armsCard.cta + '</a>',
    '          <a class="arms-btn-ghost" href="https://arms.juris.earth/">' + content.armsCard.masterCta + '</a>',
    '        </div>',
    '      </section>',
    '      <!-- ARMS-SUMMARY-CARD:END -->'
  ].join('\n');

  const trustCard = [
    '      <!-- TRUST-SUMMARY-CARD:START -->',
    '      <section class="arms-summary-card" aria-labelledby="trust-pillar-heading">',
    '        <p class="arms-summary-eyebrow">' + content.trustCard.eyebrow + '</p>',
    '        <h2 id="trust-pillar-heading">' + content.trustCard.heading + '</h2>',
    '        <p>' + content.trustCard.body + '</p>',
    '        <div class="arms-summary-actions">',
    '          <a class="arms-btn" href="' + pathPrefix + '/private-trust-law/">' + content.trustCard.cta + '</a>',
    '          <a class="arms-btn-ghost" href="https://trust.juris.earth/">' + content.trustCard.masterCta + '</a>',
    '        </div>',
    '      </section>',
    '      <!-- TRUST-SUMMARY-CARD:END -->'
  ].join('\n');

  const cardsCombined = armsCard + '\n' + trustCard;

  if (html.includes('<!-- ARMS-SUMMARY-CARD:START -->')) {
    html = html.replace(/<!-- ARMS-SUMMARY-CARD:START -->[\s\S]*?<!-- ARMS-SUMMARY-CARD:END -->/, armsCard.trim());
    if (html.includes('<!-- TRUST-SUMMARY-CARD:START -->')) {
      html = html.replace(/<!-- TRUST-SUMMARY-CARD:START -->[\s\S]*?<!-- TRUST-SUMMARY-CARD:END -->/, trustCard.trim());
    } else {
      html = html.replace(/<!-- ARMS-SUMMARY-CARD:END -->/, '<!-- ARMS-SUMMARY-CARD:END -->\n' + trustCard);
    }
  } else if (/<div class="wrap page-body">\s*<div class="note">[\s\S]*?<\/div>/.test(html)) {
    html = html.replace(/(<div class="wrap page-body">\s*<div class="note">[\s\S]*?<\/div>)/, '$1\n' + cardsCombined);
  } else if (html.includes('<div class="wrap page-body">')) {
    html = html.replace('<div class="wrap page-body">', '<div class="wrap page-body">\n' + cardsCombined);
  } else if (/<main class="wrap page-body">[\s\S]*?<\/header>/.test(html)) {
    html = html.replace(/(<main class="wrap page-body">[\s\S]*?<\/header>)/, '$1\n' + cardsCombined);
  } else if (html.includes('<main id="main">')) {
    html = html.replace('<main id="main">', '<main id="main">\n    <div class="wrap">\n' + cardsCombined + '\n    </div>');
  }

  fs.writeFileSync(filePath, html, 'utf8');
  return true;
}

// 1. Append RIGHT TO BEAR ARMS CSS block to Regions 05-15
const cymruCss = fs.readFileSync(path.join(REPO, 'nations/04-cymru/site/styles.css'), 'utf8');
const armsCssStart = cymruCss.indexOf('/* === RIGHT TO BEAR ARMS STYLES === */');
if (armsCssStart === -1) throw new Error('Could not find RIGHT TO BEAR ARMS STYLES in 04-cymru/site/styles.css');
const armsCssBlock = '\n' + cymruCss.slice(armsCssStart);

let cssUpdated = 0;
let pagesWritten = 0;
let homepagesUpdated = 0;

// 2. Process Regions 05-15 (EN + native)
const fullRegions = [...REGIONS_PART_1, ...REGIONS_PART_2, ...REGIONS_PART_3];
for (const region of fullRegions) {
  const siteDir = path.join(REPO, 'nations', region.dir, 'site');
  const cssPath = path.join(siteDir, 'styles.css');
  const css = fs.readFileSync(cssPath, 'utf8');
  if (!css.includes('/* === RIGHT TO BEAR ARMS STYLES === */')) {
    fs.writeFileSync(cssPath, css + armsCssBlock, 'utf8');
    cssUpdated++;
  }

  const brandAnchor = extractBrandAnchor(path.join(siteDir, 'index.html'), region.nameEn, region.shortEn);

  // EN pages + homepage
  const enLang = region.langs.find(l => l.code === 'en');
  for (const kind of ['arms', 'trust']) {
    const slug = kind === 'arms' ? 'right-to-bear-arms' : 'private-trust-law';
    const outDir = path.join(siteDir, slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(
      path.join(outDir, 'index.html'),
      renderPillarPage({ region, langObj: enLang, content: region.en, kind, brandAnchor }),
      'utf8'
    );
    pagesWritten++;
  }
  if (injectHomepagePillarLinksAndCards(path.join(siteDir, 'index.html'), '', region.en)) {
    homepagesUpdated++;
  }

  // Native-tongue pages + homepages
  for (const langObj of region.langs.filter(l => l.code !== 'en')) {
    const natContent = region.native?.[langObj.code];
    if (!natContent) throw new Error('Missing native content for ' + region.dir + ' / ' + langObj.code);
    const langSiteDir = path.join(siteDir, langObj.code);
    for (const kind of ['arms', 'trust']) {
      const slug = kind === 'arms' ? 'right-to-bear-arms' : 'private-trust-law';
      const outDir = path.join(langSiteDir, slug);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(
        path.join(outDir, 'index.html'),
        renderPillarPage({ region, langObj, content: natContent, kind, brandAnchor }),
        'utf8'
      );
      pagesWritten++;
    }
    if (injectHomepagePillarLinksAndCards(path.join(langSiteDir, 'index.html'), langObj.pathPrefix, natContent)) {
      homepagesUpdated++;
    }
  }
}

// 3. Process Regions 16 (ar, he) & 17 (pa) native editions + add lang-switch to their existing EN Arms/Trust pages
for (const region of REGIONS_PART_4) {
  const siteDir = path.join(REPO, 'nations', region.dir, 'site');
  const brandAnchor = extractBrandAnchor(path.join(siteDir, 'index.html'), region.nameEn, region.shortEn);

  for (const langObj of region.langs.filter(l => l.code !== 'en')) {
    const natContent = region.native[langObj.code];
    const langSiteDir = path.join(siteDir, langObj.code);
    for (const kind of ['arms', 'trust']) {
      const slug = kind === 'arms' ? 'right-to-bear-arms' : 'private-trust-law';
      const outDir = path.join(langSiteDir, slug);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(
        path.join(outDir, 'index.html'),
        renderPillarPage({ region, langObj, content: natContent, kind, brandAnchor }),
        'utf8'
      );
      pagesWritten++;
    }
    if (injectHomepagePillarLinksAndCards(path.join(langSiteDir, 'index.html'), langObj.pathPrefix, natContent)) {
      homepagesUpdated++;
    }
  }

  for (const slug of ['right-to-bear-arms', 'private-trust-law']) {
    const enPagePath = path.join(siteDir, slug, 'index.html');
    if (fs.existsSync(enPagePath)) {
      let html = fs.readFileSync(enPagePath, 'utf8');
      const sw = renderLangSwitch(region.langs, 'en', slug);
      if (html.includes('<nav class="lang-switch"')) {
        html = html.replace(/<nav class="lang-switch"[\s\S]*?<\/nav>/, sw.trim());
      } else {
        html = html.replace(/(<\/details>\s*)(<\/div>\s*<\/div>\s*<\/header>)/, '$1\n' + sw + '\n      $2');
      }
      fs.writeFileSync(enPagePath, html, 'utf8');
    }
  }
}

// 4. Update arms.juris.earth & trust.juris.earth to list all 18 regional chapters
const ALL_18_CHAPTERS = [
  {
    name: 'JURIS Alba (Scotland)', sub: 'alba.juris.earth',
    armsDesc: 'The wapinschaw, the Declaration of Arbroath (1320), the Claim of Right (1689), and Highland disarmament.',
    trustDesc: 'Dùthchas kin-stewardship, Scots law separate patrimony, the Declaration of Arbroath (1320), and the Claim of Right (1689).'
  },
  {
    name: 'JURIS England', sub: 'england.juris.earth',
    armsDesc: 'From King Ine’s fyrd and Alfred’s burhs to the Assize of Arms, Magna Carta, and the yeoman longbow.',
    trustDesc: 'Medieval uses, Magna Carta, the Charter of the Forest, classical English Equity, Knight v Knight, Milroy v Lord, and Form RX1.'
  },
  {
    name: 'JURIS na hÉireann (Ireland)', sub: 'eire.juris.earth',
    armsDesc: 'Brehon Law (Fénechas), the 1317 Remonstrance, the Irish Volunteers of 1782, and 1916.',
    trustDesc: 'Brehon Law (Fénechas), derbfhine and fintiu stewardship, Penal Law equitable trusts, and 32-county lawful trusts.'
  },
  {
    name: 'JURIS Cymru (Wales)', sub: 'cymru.juris.earth',
    armsDesc: 'Cyfraith Hywel, the bows of Gwent, and the ancestral duty of the free Welsh.',
    trustDesc: 'Cyfraith Hywel, the gwely and gafael kindred holding, restorative law, and the Private Express Trust.'
  },
  ...fullRegions.map(r => ({
    name: r.nameEn,
    sub: r.host,
    armsDesc: r.hubArmsDesc,
    trustDesc: r.hubTrustDesc,
  })),
  {
    name: 'JURIS Holy Land', sub: 'holyland.juris.earth',
    armsDesc: 'Torah (Exodus 22:2, rodef), Gospel (Luke 22:36), and Islamic (daf’ al-sa’il) self-defence united under Natural Law.',
    trustDesc: 'Torah Jubilee &amp; Shemittah, Gospel oikonomoi stewardship, and Islamic Waqf endowment united on one shared land.'
  },
  {
    name: 'JURIS Panjab', sub: 'panjab.juris.earth',
    armsDesc: 'Miri-Piri, Guru Gobind Singh’s Zafarnama (1705), the Kirpan, and the 1878 Indian Arms Act.',
    trustDesc: 'Kirat Karo, Vand Chhako, Shamilat Deh village commons, and intergenerational Panjabi stewardship.'
  },
  {
    name: 'JURIS Texas', sub: 'texas.juris.earth',
    armsDesc: 'Gonzales “Come and Take It” (1835), the Texas Declaration of Independence (1836), and Article I, Section 23.',
    trustDesc: 'Texian homestead equity, private express trusts, and constitutional property protection under Trial by Jury.'
  },
];

function updateHub(hubPath, kind) {
  let html = fs.readFileSync(hubPath, 'utf8');
  const slug = kind === 'arms' ? 'right-to-bear-arms' : 'private-trust-law';
  const items = ALL_18_CHAPTERS.map(c => {
    const desc = kind === 'arms' ? c.armsDesc : c.trustDesc;
    return '    <li><a href="https://' + c.sub + '/' + slug + '/"><span class="arms-region-domain">' + c.sub + '</span><strong>' + c.name + '</strong><span>' + desc + '</span></a></li>';
  }).join('\n');

  html = html.replace(/Seven Living Traditions/g, 'Eighteen Living Traditions');
  html = html.replace(/<ul class="arms-regions-grid">[\s\S]*?<\/ul>/, '<ul class="arms-regions-grid">\n' + items + '\n  </ul>');
  fs.writeFileSync(hubPath, html, 'utf8');
}

updateHub(path.join(REPO, 'subdomains/arms/site/index.html'), 'arms');
updateHub(path.join(REPO, 'subdomains/trust/site/index.html'), 'trust');

// 5. Fix stale "17" chapter counts across all regional homepages (EN + native tongues)
const staleReplacements = [
  ['Caibideil 01 de 17', 'Caibideil 01 de 18'],
  ['Caibidil 03 de 17', 'Caibidil 03 de 18'],
  ['Pennod 04 o 17', 'Pennod 04 o 18'],
  ['Chaptra 05 a 17', 'Chaptra 05 a 18'],
  ['Cabdil 06 jeh 17', 'Cabdil 06 jeh 18'],
  ['Pennad 07 diwar 17', 'Pennad 07 diwar 18'],
  ['08. kapitulua (17tik)', '08. kapitulua (18tik)'],
  ['Capítol 09 de 17', 'Capítol 09 de 18'],
  ['Chapitre 11 sur 17', 'Chapitre 11 sur 18'],
  ['Capítol 12 sus 17', 'Capítol 12 sus 18'],
  ['Capítulo 13 de 17', 'Capítulo 13 de 18'],
  ['Capitolo 14 di 17', 'Capitolo 14 di 18'],
  ['Bölüm 15 / 17', 'Bölüm 15 / 18'],
  ['الفصل 16 من 17', 'الفصل 16 من 18'],
  ['פרק 16 מתוך 17', 'פרק 16 מתוך 18'],
  ['ਕੁੱਲ 17 ਅਤੇ ਵਧ ਰਹੇ', 'ਕੁੱਲ 18 ਅਤੇ ਵਧ ਰਹੇ'],
  ['Chapter 09 of 17', 'Chapter 09 of 18'],
];

let staleFixed = 0;
for (const dir of fs.readdirSync(path.join(REPO, 'nations'))) {
  const siteDir = path.join(REPO, 'nations', dir, 'site');
  if (!fs.existsSync(siteDir)) continue;
  const candidates = [path.join(siteDir, 'index.html')];
  for (const sub of fs.readdirSync(siteDir)) {
    const p = path.join(siteDir, sub, 'index.html');
    if (fs.existsSync(p) && sub !== 'right-to-bear-arms' && sub !== 'private-trust-law') {
      candidates.push(p);
    }
  }
  for (const f of candidates) {
    let html = fs.readFileSync(f, 'utf8');
    let changed = false;
    for (const [from, to] of staleReplacements) {
      if (html.includes(from)) {
        html = html.split(from).join(to);
        changed = true;
      }
    }
    if (changed) {
      fs.writeFileSync(f, html, 'utf8');
      staleFixed++;
    }
  }
}

console.log(JSON.stringify({ cssUpdated, pagesWritten, homepagesUpdated, staleFixed, hubsUpdated: 2 }, null, 2));

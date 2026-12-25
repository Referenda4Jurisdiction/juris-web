// Weaves Historic Records into all 17 regional subdomains (34 HTML pages + 17 stylesheets)
// arranged into five natural thematic sections with Da Vinci School sacred geometry (phi = 1.618).
// Zero JS, 100% CSP-safe (script-src 'none').
import fs from 'node:fs';
import path from 'node:path';
import { STARTER_ARCHIVES, ARCHIVE_COVENANT_COPY, NATIVE_ARCHIVE } from './historic-records-data.mjs';
import { installPolishGuard } from './subdomain-mobile-polish.mjs';

installPolishGuard();

const REPO = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

const FULL_ARCHIVE_FILES = {
  '01-alba': '/workspace/JURIS/01-JURIS-Nations/01-JURIS-Alba-Scotland/READING-AND-WATCHLIST.md',
  '02-england': '/workspace/JURIS/01-JURIS-Nations/02-JURIS-England/READING-AND-WATCHLIST.md',
  '03-eire': '/workspace/JURIS/01-JURIS-Nations/03-JURIS-Eire-Ireland/READING-AND-WATCHLIST.md',
  '04-cymru': '/workspace/JURIS/01-JURIS-Nations/04-JURIS-Cymru-Wales/READING-AND-WATCHLIST.md',
  '16-theholyland': '/workspace/holy-land/READING-AND-WATCHLIST.md',
  '17-panjab': '/workspace/JURIS/01-JURIS-Nations/JURIS-Panjab/READING-AND-WATCHLIST.md',
};

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function mdInline(raw = '') {
  let s = String(raw).trim();
  const links = [];
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
    const idx = links.length;
    links.push({ label, url });
    return '@@LINK_' + idx + '@@';
  });
  s = s.replace(/<(https?:\/\/[^>]+)>/g, (_, url) => {
    const idx = links.length;
    links.push({ label: url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), url });
    return '@@LINK_' + idx + '@@';
  });
  s = s.replace(/(https?:\/\/[^\s<>)]+)/g, (url) => {
    const clean = url.replace(/[.,;]+$/, '');
    const trail = url.slice(clean.length);
    const idx = links.length;
    links.push({ label: clean.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), url: clean });
    return '@@LINK_' + idx + '@@' + trail;
  });
  s = esc(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  s = s.replace(/@@LINK_(\d+)@@/g, (_, i) => {
    const { label, url } = links[Number(i)];
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + '</a>';
  });
  return s;
}

const BREACH_SUBSECTION_RE = /(union fraud|culloden|clearance|norman|yoke|enclosure|peterloo|1688|1694|bank of england|famine|plantation|partition|conquest|blue books|tryweryn|mandate|colonial|statutory fraud|state crimes|1984|impunity|suppression|dismemberment|radicalism|revolt|working-class)/i;

function parseFullArchive(filePath) {
  const txt = fs.readFileSync(filePath, 'utf8');
  const lines = txt.split(/\r?\n/);
  let section = 0;
  let subHeading = '';
  const heritage = [], breach = [], primary = [], documentary = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (/^##\s+/.test(line)) {
      if (/reading list|section 1|1\.\s*reading/i.test(line)) section = 1;
      else if (/watchlist|videos|documentaries|section 2|2\.\s*watch/i.test(line)) section = 2;
      else if (/primary|online|archives|section 3|3\.\s*online/i.test(line)) section = 3;
      subHeading = '';
      continue;
    }
    if (/^###\s+/.test(line)) { subHeading = line.replace(/^###\s+/, '').trim(); continue; }
    if (!section) continue;
    if (/^\|[\s:-]+\|/.test(line)) continue;
    if (/^\|\s*(Author|Title|Work|Resource|Document|Archive|Book|Category|#)\s*\|/i.test(line)) continue;

    let itemHtml = null;
    if (line.startsWith('|') && line.endsWith('|')) {
      const cells = line.slice(1, -1).split('|').map((c) => c.trim());
      if (cells.length >= 2) {
        if (section === 1) {
          const [c0, c1, c2, c3] = cells;
          const parts = [];
          if (c0) parts.push('<strong>' + mdInline(c0) + '</strong>');
          if (c1) parts.push(mdInline(c1));
          if (c2) parts.push('(' + mdInline(c2) + ')');
          const note = c3 ? '<span class="resource-meta">' + mdInline(c3) + '</span>' : '';
          itemHtml = parts.join(' — ') + note;
        } else {
          const urlIdx = cells.findIndex((c) => /https?:\/\//.test(c));
          const urlMatch = urlIdx >= 0 ? cells[urlIdx].match(/https?:\/\/[^\s)>"]+/) : null;
          const url = urlMatch ? urlMatch[0].replace(/[.,;]+$/, '') : null;
          const title = cells[0] || '';
          const org = urlIdx !== 1 && cells[1] ? cells[1] : '';
          const noteCells = cells.filter((_, idx) => idx !== 0 && idx !== urlIdx && !(idx === 1 && org));
          const note = noteCells.join(' · ');
          const titlePart = url
            ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"><strong>' + mdInline(title) + '</strong></a>'
            : '<strong>' + mdInline(title) + '</strong>';
          const orgPart = org ? ' — ' + mdInline(org) : '';
          const notePart = note ? '<span class="resource-meta">' + mdInline(note) + '</span>' : '';
          itemHtml = titlePart + orgPart + notePart;
        }
      }
    } else if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      const body = line.replace(/^([-*]|\d+\.)\s+/, '').trim();
      if (/^(\*?(Verification|Note|Compiled|Status):)/i.test(body)) continue;
      itemHtml = mdInline(body);
    }
    if (!itemHtml) continue;
    if (section === 1) {
      if (BREACH_SUBSECTION_RE.test(subHeading)) breach.push(itemHtml);
      else heritage.push(itemHtml);
    } else if (section === 2) documentary.push(itemHtml);
    else if (section === 3) primary.push(itemHtml);
  }
  if (breach.length === 0 && heritage.length > 4) {
    const split = Math.ceil(heritage.length / 2);
    breach.push(...heritage.splice(split));
  }
  return { heritage, breach, primary, documentary };
}

function renderStarterItem(item) {
  if (item.author) {
    return '<strong>' + esc(item.author) + '</strong> — <em>' + esc(item.title) + '</em> (' + esc(item.year) + ')' +
      (item.note ? '<span class="resource-meta">' + esc(item.note) + '</span>' : '');
  }
  const titleHtml = item.url
    ? '<a href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer"><strong>' + esc(item.title) + '</strong></a>'
    : '<strong>' + esc(item.title) + '</strong>';
  const orgHtml = item.org ? ' — ' + esc(item.org) : '';
  const noteHtml = item.note ? '<span class="resource-meta">' + esc(item.note) + '</span>' : '';
  return titleHtml + orgHtml + noteHtml;
}

function buildEnglishSection(regionDir, archive, isFullArchive) {
  const covenantCopy = ARCHIVE_COVENANT_COPY[regionDir];
  const totalCount = archive.heritage.length + archive.breach.length + archive.primary.length + archive.documentary.length;
  const badgeText = isFullArchive
    ? 'Complete Regional Archive · ' + totalCount + ' Verified Records'
    : 'Verified Starter Archive · ' + totalCount + ' Primary Records';
  const renderList = (items) => items.map((li) => '              <li>' + li + '</li>').join('\n');
  return [
    '<section class="learning-section archive-records" id="historic-records" aria-labelledby="historic-records-heading">',
    '      <div class="wrap">',
    '        <div class="archive-head">',
    '          <img class="archive-emblem" src="assets/juris-archive-seal.svg" alt="JURIS Sacred Geometry Seal" width="96" height="96" loading="lazy" />',
    '          <div class="archive-head-copy">',
    '            <p class="eyebrow">Primary Source Archive · ' + esc(badgeText) + '</p>',
    '            <h2 id="historic-records-heading">Historic Records</h2>',
    '            <p>Every record below is drawn from verifiable historical, legal, and documentary sources so every reader may examine the evidence firsthand and stand in lawful jurisdiction.</p>',
    '          </div>',
    '        </div>',
    '        <div class="archive-stack">',
    '          <details class="archive-panel" open>',
    '            <summary class="archive-summary">',
    '              <span class="archive-num">Section I</span>',
    '              <span class="archive-title">Living Heritage &amp; Foundational History</span>',
    '              <span class="archive-meta">' + archive.heritage.length + ' records</span>',
    '            </summary>',
    '            <div class="archive-body">',
    '              <ul class="resource-list">',
    renderList(archive.heritage),
    '              </ul>',
    '            </div>',
    '          </details>',
    '          <details class="archive-panel">',
    '            <summary class="archive-summary">',
    '              <span class="archive-num">Section II</span>',
    '              <span class="archive-title">The Wound, Usurpation &amp; Constitutional Breach</span>',
    '              <span class="archive-meta">' + archive.breach.length + ' records</span>',
    '            </summary>',
    '            <div class="archive-body">',
    '              <ul class="resource-list">',
    renderList(archive.breach),
    '              </ul>',
    '            </div>',
    '          </details>',
    '          <details class="archive-panel">',
    '            <summary class="archive-summary">',
    '              <span class="archive-num">Section III</span>',
    '              <span class="archive-title">Primary Charters, Archives &amp; Legal Record</span>',
    '              <span class="archive-meta">' + archive.primary.length + ' primary links</span>',
    '            </summary>',
    '            <div class="archive-body">',
    '              <ul class="resource-list">',
    renderList(archive.primary),
    '              </ul>',
    '            </div>',
    '          </details>',
    '          <details class="archive-panel">',
    '            <summary class="archive-summary">',
    '              <span class="archive-num">Section IV</span>',
    '              <span class="archive-title">Documentary Record &amp; Living Testimony</span>',
    '              <span class="archive-meta">' + archive.documentary.length + ' records</span>',
    '            </summary>',
    '            <div class="archive-body">',
    '              <ul class="resource-list">',
    renderList(archive.documentary),
    '              </ul>',
    '            </div>',
    '          </details>',
    '          <details class="archive-panel archive-covenant-panel">',
    '            <summary class="archive-summary">',
    '              <span class="archive-num">Section V</span>',
    '              <span class="archive-title">Study, Verify &amp; Stand in Jurisdiction</span>',
    '              <span class="archive-meta">Next steps &amp; open covenants</span>',
    '            </summary>',
    '            <div class="archive-body">',
    '              <p class="archive-covenant">' + esc(covenantCopy) + '</p>',
    '              <p class="archive-links">',
    '                <a class="archive-btn" href="https://juris.earth/courts-of-conscience/">Courts of Conscience</a>',
    '                <a class="archive-btn" href="https://juris.earth/right-to-self-determination/">Right to Self-Determination</a>',
    '                <a class="archive-btn" href="https://juris.earth/about/">Multi-DAO &amp; Open Source</a>',
    '              </p>',
    '            </div>',
    '          </details>',
    '        </div>',
    '      </div>',
    '    </section>'
  ].join('\n');
}

function buildNativeSection(langCode) {
  const loc = NATIVE_ARCHIVE[langCode];
  if (!loc) throw new Error('Missing NATIVE_ARCHIVE for lang: ' + langCode);
  const cards = loc.sections.map(([label, desc]) =>
    '          <div class="archive-mini-card"><h3>' + esc(label) + '</h3><p>' + esc(desc) + '</p></div>'
  ).join('\n');
  return [
    '<section class="learning-section archive-records" id="historic-records" aria-labelledby="historic-records-heading">',
    '      <div class="wrap">',
    '        <div class="archive-head">',
    '          <img class="archive-emblem" src="../assets/juris-archive-seal.svg" alt="JURIS Sacred Geometry Seal" width="88" height="88" loading="lazy" />',
    '          <div class="archive-head-copy">',
    '            <p class="eyebrow">' + esc(loc.eyebrow) + '</p>',
    '            <h2 id="historic-records-heading">' + esc(loc.heading) + '</h2>',
    '            <p>' + esc(loc.intro) + '</p>',
    '          </div>',
    '        </div>',
    '        <div class="archive-mini-grid">',
    cards,
    '        </div>',
    '        <p class="archive-native-cta"><a class="archive-btn" href="../#historic-records">' + esc(loc.cta) + ' &rarr;</a></p>',
    '      </div>',
    '    </section>'
  ].join('\n');
}

const OLD_CSS_MARKER = '/* ---------- Pentagon Historic Records (Sacred Geometry phi = 1.618, Zero-JS) ---------- */';
const ARCHIVE_CSS_MARKER = '/* ---------- Historic Records Archive (Sacred Geometry phi = 1.618, Zero-JS) ---------- */';
const ARCHIVE_CSS = [
  '',
  ARCHIVE_CSS_MARKER,
  '.archive-head { display: grid; grid-template-columns: auto 1fr; gap: 1.618rem; align-items: center; margin-bottom: 1.618rem; padding-bottom: 1.25rem; border-bottom: 1px solid var(--line, #d8d3c8); }',
  '.archive-emblem { width: 5.5rem; height: 5.5rem; display: block; flex-shrink: 0; }',
  '.archive-head-copy h2 { margin-top: 0.25rem; margin-bottom: 0.5rem; }',
  '.archive-head-copy p:last-child { margin-bottom: 0; max-width: 54rem; }',
  '.archive-stack { display: grid; gap: 0.85rem; }',
  '.archive-panel { background: var(--white, #ffffff); border: 1px solid var(--line, #d8d3c8); border-left: 4px solid var(--gold, #b08d57); }',
  '[dir="rtl"] .archive-panel { border-left: 1px solid var(--line, #d8d3c8); border-right: 4px solid var(--gold, #b08d57); }',
  '.archive-panel[open] { border-left-color: var(--navy, #0a2240); box-shadow: 0 4px 16px rgba(10, 34, 64, 0.06); }',
  '[dir="rtl"] .archive-panel[open] { border-left-color: var(--line, #d8d3c8); border-right-color: var(--navy, #0a2240); }',
  '.archive-summary { list-style: none; cursor: pointer; display: grid; grid-template-columns: auto 1fr auto; gap: 0.75rem 1.25rem; align-items: baseline; padding: 1rem 1.25rem; background: var(--ivory, #f8f7f4); user-select: none; }',
  '.archive-summary::-webkit-details-marker { display: none; }',
  '.archive-summary:hover { background: #f1eee6; }',
  '.archive-num { font-family: var(--serif, Georgia, serif); font-size: 0.82rem; font-weight: 700; letter-spacing: 0.09em; text-transform: uppercase; color: var(--gold, #b08d57); white-space: nowrap; }',
  '.archive-title { font-family: var(--serif, Georgia, serif); font-size: 1.08rem; font-weight: 600; color: var(--navy, #0a2240); }',
  '.archive-meta { font-size: 0.8rem; color: var(--muted, #5c6370); white-space: nowrap; }',
  '.archive-body { padding: 1.15rem 1.35rem 1.35rem; border-top: 1px solid var(--line, #d8d3c8); }',
  '.archive-body .resource-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.68rem; }',
  '.archive-body .resource-list li { padding-bottom: 0.68rem; border-bottom: 1px solid rgba(216, 211, 200, 0.55); line-height: 1.55; }',
  '.archive-body .resource-list li:last-child { padding-bottom: 0; border-bottom: none; }',
  '.archive-body .resource-meta { display: block; margin-top: 0.2rem; font-size: 0.88rem; color: var(--muted, #5c6370); }',
  '.archive-covenant { font-family: var(--serif, Georgia, serif); font-size: 1.06rem; line-height: 1.618; color: var(--navy, #0a2240); margin: 0 0 1rem; }',
  '.archive-links, .archive-native-cta { display: flex; flex-wrap: wrap; gap: 0.75rem; margin: 1rem 0 0; }',
  '.archive-btn { display: inline-block; padding: 0.55rem 1.05rem; font-size: 0.86rem; font-weight: 600; letter-spacing: 0.04em; text-decoration: none; color: var(--navy, #0a2240); border: 1px solid var(--gold, #b08d57); background: var(--ivory, #f8f7f4); }',
  '.archive-btn:hover { background: var(--navy, #0a2240); color: var(--white, #ffffff); border-color: var(--navy, #0a2240); }',
  '.archive-mini-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 1rem; margin-top: 1rem; }',
  '.archive-mini-card { background: var(--white, #ffffff); border: 1px solid var(--line, #d8d3c8); border-top: 3px solid var(--gold, #b08d57); padding: 1rem 1.15rem; }',
  '.archive-mini-card h3 { font-family: var(--serif, Georgia, serif); font-size: 0.92rem; letter-spacing: 0.05em; color: var(--navy, #0a2240); margin: 0 0 0.45rem; }',
  '.archive-mini-card p { margin: 0; font-size: 0.9rem; line-height: 1.55; }',
  '@media (max-width: 720px) { .archive-head { grid-template-columns: 1fr; } .archive-summary { grid-template-columns: 1fr; gap: 0.25rem; } .archive-meta { white-space: normal; } }',
  ''
].join('\n');

function replaceHistoricSection(htmlPath, newSectionHtml) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const re = /<section\b[^>]*\bid="historic-records"[^>]*>[\s\S]*?<\/section>/;
  if (!re.test(html)) throw new Error('Could not find #historic-records section in ' + htmlPath);
  fs.writeFileSync(htmlPath, html.replace(re, newSectionHtml), 'utf8');
}

function updateStylesheet(cssPath) {
  let css = fs.readFileSync(cssPath, 'utf8');
  for (const marker of [OLD_CSS_MARKER, ARCHIVE_CSS_MARKER]) {
    const idx = css.indexOf(marker);
    if (idx !== -1) css = css.slice(0, idx).trimEnd() + '\n';
  }
  fs.writeFileSync(cssPath, css.trimEnd() + '\n' + ARCHIVE_CSS, 'utf8');
}

const nationDirs = fs.readdirSync(path.join(REPO, 'nations')).filter((d) => /^\d{2}-/.test(d)).sort();
const summary = [];

for (const dir of nationDirs) {
  const siteDir = path.join(REPO, 'nations', dir, 'site');
  if (!FULL_ARCHIVE_FILES[dir] && !STARTER_ARCHIVES[dir]) {
    // No Historic Records source data for this region (for example 18-texas): leave it unchanged.
    summary.push({ dir, skipped: 'no Historic Records source data' });
    continue;
  }
  const isFull = Boolean(FULL_ARCHIVE_FILES[dir]);
  const archive = isFull
    ? parseFullArchive(FULL_ARCHIVE_FILES[dir])
    : {
        heritage: STARTER_ARCHIVES[dir].what.map(renderStarterItem),
        breach: STARTER_ARCHIVES[dir].why.map(renderStarterItem),
        primary: STARTER_ARCHIVES[dir].how.map(renderStarterItem),
        documentary: STARTER_ARCHIVES[dir].whatIf.map(renderStarterItem),
      };
  replaceHistoricSection(path.join(siteDir, 'index.html'), buildEnglishSection(dir, archive, isFull));
  updateStylesheet(path.join(siteDir, 'styles.css'));
  const subdirs = fs.readdirSync(siteDir).filter((name) => {
    const full = path.join(siteDir, name);
    return /^[a-z]{2}$/.test(name) && fs.statSync(full).isDirectory() && fs.existsSync(path.join(full, 'index.html'));
  });
  for (const lang of subdirs) {
    replaceHistoricSection(path.join(siteDir, lang, 'index.html'), buildNativeSection(lang));
  }
  summary.push({
    region: dir, tier: isFull ? 'FULL' : 'STARTER',
    heritage: archive.heritage.length, breach: archive.breach.length, primary: archive.primary.length, documentary: archive.documentary.length,
    total: archive.heritage.length + archive.breach.length + archive.primary.length + archive.documentary.length,
    langs: subdirs.join(','),
  });
}
console.table(summary);
console.log('Total regions updated:', summary.length);
console.log('Total records woven:', summary.reduce((a, b) => a + (b.total || 0), 0));

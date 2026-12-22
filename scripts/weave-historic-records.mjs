// Weaves Historic Records into all 17 regional subdomains (34 HTML pages + 17 stylesheets)
// structured around the 5-Pillar ESR Pentagon Model (What, Why, How, What If, When)
// and Da Vinci School sacred geometry (regular pentagon + golden ratio phi = 1.618).
// Zero JS, 100% CSP-safe (script-src 'none').
import fs from 'node:fs';
import path from 'node:path';
import { STARTER_ARCHIVES, PILLAR_FIVE_WHEN, NATIVE_PENTAGON } from './historic-records-data.mjs';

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

const WHY_SUBSECTION_RE = /(union fraud|culloden|clearance|norman|yoke|enclosure|peterloo|1688|1694|bank of england|famine|plantation|partition|conquest|blue books|tryweryn|mandate|colonial|statutory fraud|state crimes|1984|impunity|suppression|dismemberment|radicalism|revolt|working-class)/i;

function parseFullArchive(filePath) {
  const txt = fs.readFileSync(filePath, 'utf8');
  const lines = txt.split(/\r?\n/);
  let section = 0;
  let subHeading = '';
  const what = [], why = [], how = [], whatIf = [];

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
      if (WHY_SUBSECTION_RE.test(subHeading)) why.push(itemHtml);
      else what.push(itemHtml);
    } else if (section === 2) whatIf.push(itemHtml);
    else if (section === 3) how.push(itemHtml);
  }
  if (why.length === 0 && what.length > 4) {
    const split = Math.ceil(what.length / 2);
    why.push(...what.splice(split));
  }
  return { what, why, how, whatIf };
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
  const whenCopy = PILLAR_FIVE_WHEN[regionDir];
  const totalCount = archive.what.length + archive.why.length + archive.how.length + archive.whatIf.length;
  const badgeText = isFullArchive
    ? 'Complete Regional Archive · ' + totalCount + ' Verified Records'
    : 'Verified Starter Archive · ' + totalCount + ' Primary Records';
  const renderList = (items) => items.map((li) => '              <li>' + li + '</li>').join('\n');
  return [
    '<section class="learning-section pentagon-records" id="historic-records" aria-labelledby="historic-records-heading">',
    '      <div class="wrap">',
    '        <div class="pentagon-head">',
    '          <img class="pentagon-emblem" src="assets/juris-pentagon.svg" alt="JURIS Sacred Geometry Pentagon" width="96" height="96" loading="lazy" />',
    '          <div class="pentagon-head-copy">',
    '            <p class="eyebrow">ESR Pentagon Model · Sacred Geometry (φ = 1.618) · ' + esc(badgeText) + '</p>',
    '            <h2 id="historic-records-heading">Historic Records</h2>',
    '            <p>Every record below is arranged along the five pillars of the <strong>Pentagon Content Model</strong> (<em>What · Why · How · What If · When</em>) in golden-ratio proportion, so every reader may test the facts from original sources and stand in lawful jurisdiction.</p>',
    '          </div>',
    '        </div>',
    '        <div class="pentagon-stack">',
    '          <details class="pentagon-panel" open>',
    '            <summary class="pentagon-summary">',
    '              <span class="pentagon-num">I · WHAT</span>',
    '              <span class="pentagon-title">Living Heritage &amp; Foundational History</span>',
    '              <span class="pentagon-meta">5% · Context before Content · ' + archive.what.length + ' records</span>',
    '            </summary>',
    '            <div class="pentagon-body">',
    '              <ul class="resource-list">',
    renderList(archive.what),
    '              </ul>',
    '            </div>',
    '          </details>',
    '          <details class="pentagon-panel">',
    '            <summary class="pentagon-summary">',
    '              <span class="pentagon-num">II · WHY</span>',
    '              <span class="pentagon-title">The Wound, Usurpation &amp; Constitutional Breach</span>',
    '              <span class="pentagon-meta">30% · Mind, Body &amp; Property · ' + archive.why.length + ' records</span>',
    '            </summary>',
    '            <div class="pentagon-body">',
    '              <ul class="resource-list">',
    renderList(archive.why),
    '              </ul>',
    '            </div>',
    '          </details>',
    '          <details class="pentagon-panel">',
    '            <summary class="pentagon-summary">',
    '              <span class="pentagon-num">III · HOW</span>',
    '              <span class="pentagon-title">Primary Charters, Archives &amp; Legal Record</span>',
    '              <span class="pentagon-meta">40% · The System Gets the Credit · ' + archive.how.length + ' primary links</span>',
    '            </summary>',
    '            <div class="pentagon-body">',
    '              <ul class="resource-list">',
    renderList(archive.how),
    '              </ul>',
    '            </div>',
    '          </details>',
    '          <details class="pentagon-panel">',
    '            <summary class="pentagon-summary">',
    '              <span class="pentagon-num">IV · WHAT IF</span>',
    '              <span class="pentagon-title">Documentary Record &amp; Living Testimony</span>',
    '              <span class="pentagon-meta">15% · Cost of Inaction &amp; Living Proof · ' + archive.whatIf.length + ' records</span>',
    '            </summary>',
    '            <div class="pentagon-body">',
    '              <ul class="resource-list">',
    renderList(archive.whatIf),
    '              </ul>',
    '            </div>',
    '          </details>',
    '          <details class="pentagon-panel pentagon-when">',
    '            <summary class="pentagon-summary">',
    '              <span class="pentagon-num">V · WHEN</span>',
    '              <span class="pentagon-title">Study, Verify &amp; Stand in Jurisdiction Now</span>',
    '              <span class="pentagon-meta">10% · Scarcity &amp; Covenant Now</span>',
    '            </summary>',
    '            <div class="pentagon-body">',
    '              <p class="pentagon-covenant">' + esc(whenCopy) + '</p>',
    '              <p class="pentagon-links">',
    '                <a class="pentagon-btn" href="https://juris.earth/courts-of-conscience/">Courts of Conscience</a>',
    '                <a class="pentagon-btn" href="https://juris.earth/right-to-self-determination/">Right to Self-Determination</a>',
    '                <a class="pentagon-btn" href="https://juris.earth/about/">Multi-DAO &amp; Open Source</a>',
    '              </p>',
    '            </div>',
    '          </details>',
    '        </div>',
    '      </div>',
    '    </section>'
  ].join('\n');
}

function buildNativeSection(langCode) {
  const loc = NATIVE_PENTAGON[langCode];
  if (!loc) throw new Error('Missing NATIVE_PENTAGON for lang: ' + langCode);
  const cards = loc.pillars.map(([label, desc]) =>
    '          <div class="pentagon-mini-card"><h3>' + esc(label) + '</h3><p>' + esc(desc) + '</p></div>'
  ).join('\n');
  return [
    '<section class="learning-section pentagon-records" id="historic-records" aria-labelledby="historic-records-heading">',
    '      <div class="wrap">',
    '        <div class="pentagon-head">',
    '          <img class="pentagon-emblem" src="../assets/juris-pentagon.svg" alt="JURIS Sacred Geometry Pentagon" width="88" height="88" loading="lazy" />',
    '          <div class="pentagon-head-copy">',
    '            <p class="eyebrow">' + esc(loc.eyebrow) + '</p>',
    '            <h2 id="historic-records-heading">' + esc(loc.heading) + '</h2>',
    '            <p>' + esc(loc.intro) + '</p>',
    '          </div>',
    '        </div>',
    '        <div class="pentagon-mini-grid">',
    cards,
    '        </div>',
    '        <p class="pentagon-native-cta"><a class="pentagon-btn" href="../#historic-records">' + esc(loc.cta) + ' &rarr;</a></p>',
    '      </div>',
    '    </section>'
  ].join('\n');
}

const PENTAGON_CSS_MARKER = '/* ---------- Pentagon Historic Records (Sacred Geometry phi = 1.618, Zero-JS) ---------- */';
const PENTAGON_CSS = [
  '',
  PENTAGON_CSS_MARKER,
  '.pentagon-head { display: grid; grid-template-columns: auto 1fr; gap: 1.618rem; align-items: center; margin-bottom: 1.618rem; padding-bottom: 1.25rem; border-bottom: 1px solid var(--line, #d8d3c8); }',
  '.pentagon-emblem { width: 5.5rem; height: 5.5rem; display: block; flex-shrink: 0; }',
  '.pentagon-head-copy h2 { margin-top: 0.25rem; margin-bottom: 0.5rem; }',
  '.pentagon-head-copy p:last-child { margin-bottom: 0; max-width: 54rem; }',
  '.pentagon-stack { display: grid; gap: 0.85rem; }',
  '.pentagon-panel { background: var(--white, #ffffff); border: 1px solid var(--line, #d8d3c8); border-left: 4px solid var(--gold, #b08d57); }',
  '[dir="rtl"] .pentagon-panel { border-left: 1px solid var(--line, #d8d3c8); border-right: 4px solid var(--gold, #b08d57); }',
  '.pentagon-panel[open] { border-left-color: var(--navy, #0a2240); box-shadow: 0 4px 16px rgba(10, 34, 64, 0.06); }',
  '[dir="rtl"] .pentagon-panel[open] { border-left-color: var(--line, #d8d3c8); border-right-color: var(--navy, #0a2240); }',
  '.pentagon-summary { list-style: none; cursor: pointer; display: grid; grid-template-columns: auto 1fr auto; gap: 0.75rem 1.25rem; align-items: baseline; padding: 1rem 1.25rem; background: var(--ivory, #f8f7f4); user-select: none; }',
  '.pentagon-summary::-webkit-details-marker { display: none; }',
  '.pentagon-summary:hover { background: #f1eee6; }',
  '.pentagon-num { font-family: var(--serif, Georgia, serif); font-size: 0.82rem; font-weight: 700; letter-spacing: 0.09em; text-transform: uppercase; color: var(--gold, #b08d57); white-space: nowrap; }',
  '.pentagon-title { font-family: var(--serif, Georgia, serif); font-size: 1.08rem; font-weight: 600; color: var(--navy, #0a2240); }',
  '.pentagon-meta { font-size: 0.8rem; color: var(--muted, #5c6370); white-space: nowrap; }',
  '.pentagon-body { padding: 1.15rem 1.35rem 1.35rem; border-top: 1px solid var(--line, #d8d3c8); }',
  '.pentagon-body .resource-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.68rem; }',
  '.pentagon-body .resource-list li { padding-bottom: 0.68rem; border-bottom: 1px solid rgba(216, 211, 200, 0.55); line-height: 1.55; }',
  '.pentagon-body .resource-list li:last-child { padding-bottom: 0; border-bottom: none; }',
  '.pentagon-body .resource-meta { display: block; margin-top: 0.2rem; font-size: 0.88rem; color: var(--muted, #5c6370); }',
  '.pentagon-covenant { font-family: var(--serif, Georgia, serif); font-size: 1.06rem; line-height: 1.618; color: var(--navy, #0a2240); margin: 0 0 1rem; }',
  '.pentagon-links, .pentagon-native-cta { display: flex; flex-wrap: wrap; gap: 0.75rem; margin: 1rem 0 0; }',
  '.pentagon-btn { display: inline-block; padding: 0.55rem 1.05rem; font-size: 0.86rem; font-weight: 600; letter-spacing: 0.04em; text-decoration: none; color: var(--navy, #0a2240); border: 1px solid var(--gold, #b08d57); background: var(--ivory, #f8f7f4); }',
  '.pentagon-btn:hover { background: var(--navy, #0a2240); color: var(--white, #ffffff); border-color: var(--navy, #0a2240); }',
  '.pentagon-mini-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 1rem; margin-top: 1rem; }',
  '.pentagon-mini-card { background: var(--white, #ffffff); border: 1px solid var(--line, #d8d3c8); border-top: 3px solid var(--gold, #b08d57); padding: 1rem 1.15rem; }',
  '.pentagon-mini-card h3 { font-family: var(--serif, Georgia, serif); font-size: 0.92rem; letter-spacing: 0.05em; color: var(--navy, #0a2240); margin: 0 0 0.45rem; }',
  '.pentagon-mini-card p { margin: 0; font-size: 0.9rem; line-height: 1.55; }',
  '@media (max-width: 720px) { .pentagon-head { grid-template-columns: 1fr; } .pentagon-summary { grid-template-columns: 1fr; gap: 0.25rem; } .pentagon-meta { white-space: normal; } }',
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
  const idx = css.indexOf(PENTAGON_CSS_MARKER);
  if (idx !== -1) css = css.slice(0, idx).trimEnd() + '\n';
  fs.writeFileSync(cssPath, css.trimEnd() + '\n' + PENTAGON_CSS, 'utf8');
}

const nationDirs = fs.readdirSync(path.join(REPO, 'nations')).filter((d) => /^\d{2}-/.test(d)).sort();
const summary = [];

for (const dir of nationDirs) {
  const siteDir = path.join(REPO, 'nations', dir, 'site');
  const isFull = Boolean(FULL_ARCHIVE_FILES[dir]);
  const archive = isFull
    ? parseFullArchive(FULL_ARCHIVE_FILES[dir])
    : {
        what: STARTER_ARCHIVES[dir].what.map(renderStarterItem),
        why: STARTER_ARCHIVES[dir].why.map(renderStarterItem),
        how: STARTER_ARCHIVES[dir].how.map(renderStarterItem),
        whatIf: STARTER_ARCHIVES[dir].whatIf.map(renderStarterItem),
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
    what: archive.what.length, why: archive.why.length, how: archive.how.length, whatIf: archive.whatIf.length,
    total: archive.what.length + archive.why.length + archive.how.length + archive.whatIf.length,
    langs: subdirs.join(','),
  });
}
console.table(summary);
console.log('Total regions updated:', summary.length);
console.log('Total records woven:', summary.reduce((a, b) => a + b.total, 0));

// Generates the self-contained, handover-ready folder for each nation chapter under nations/.
// Source of truth: src/data/nations.ts (parsed as data) and the shared design assets.
// Run: node scripts/generate-nation-packages.mjs
import fs from 'node:fs';
import path from 'node:path';
import { installPolishGuard } from './subdomain-mobile-polish.mjs';

installPolishGuard();

const root = new URL('..', import.meta.url).pathname;
const { nations } = await import('../src/data/nations.ts');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const emblem = fs.readFileSync(path.join(root, 'public/assets/juris-emblem.svg'));
const divider = fs.readFileSync(path.join(root, 'public/assets/juris-divider.svg'));
const favicon = fs.readFileSync(path.join(root, 'public/favicon.svg'));
const headers = fs.readFileSync(path.join(root, 'public/_headers'));

const css = fs.readFileSync(path.join(root, 'src/styles/global.css'), 'utf8') + `
/* Standalone nation site additions */
.standalone-top { background: #0a2240; color: #f8f7f4; text-align: center; padding: 2.618rem 1rem 1.618rem; }
.standalone-top img { width: 6.5rem; height: 6.5rem; }
.standalone-top .wordmark-name { display: block; margin-top: 0.618rem; }
.standalone-note { font-size: 0.85rem; }
`;

// Legacy bootstrap (December 2026 starter handover packages). The regional sites under
// nations/ have since been fully built out, so re-running this bootstrap over existing
// packages would replace the live pages, stylesheets, headers and READMEs with the old
// starter templates. Existing nation packages are therefore left untouched; set
// JURIS_GENERATOR_OVERWRITE=1 only to deliberately regenerate the starter packages.
const index = [];
const keptPackages = [];
for (const n of nations) {
  const num = String(n.order).padStart(2, '0');
  const dirName = num + '-' + n.slug;
  const dir = path.join(root, 'nations', dirName);
  if (process.env.JURIS_GENERATOR_OVERWRITE !== '1' && fs.existsSync(path.join(dir, 'site/index.html'))) {
    keptPackages.push(dirName);
    continue;
  }
  fs.mkdirSync(path.join(dir, 'site/assets'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'content'), { recursive: true });

  const optionalDomain = n.optionalIndependentDomain || null;
  const umbrellaPath = 'https://juris.earth/' + n.slug + '/';
  const config = {
    chapter: n.name,
    order: n.order,
    slug: n.slug,
    defaultInterimDomain: n.domain,
    umbrellaPath,
    optionalIndependentDomain: optionalDomain,
    languages: n.languages,
    foundingCharter: n.charter,
    handover: {
      separable: true,
      standaloneOutput: 'site/',
      suggestedRepository: 'juris-' + n.slug,
      suggestedPagesProject: 'juris-' + n.slug,
      notes: 'Default interim web address is ' + n.domain + ' (redirecting via 302 to ' + umbrellaPath + '). This folder is self-contained and can be copied into its own GitHub repository and deployed to its own Cloudflare Pages project (or another static host) under the regional team\'s own account, with any independent domain they choose to register.',
    },
  };
  fs.writeFileSync(path.join(dir, 'chapter.json'), JSON.stringify(config, null, 2) + '\n');

  for (const lang of n.languages) {
    const code = lang.code;
    const md = code === 'en'
      ? '---\nchapter: ' + JSON.stringify(n.name) + '\nlang: en\nstatus: starter\n---\n\n# ' + n.name + '\n\n**Default interim address:** `' + n.domain + '`\n\n**Primary founding charter:** ' + n.charter + '\n\n**Summons:** ' + n.piece + '\n\nThe full summons for this chapter will be added here from the approved campaign materials.\n'
      : '---\nchapter: ' + JSON.stringify(n.name) + '\nlang: ' + code + '\nstatus: awaiting-translation\n---\n\n<!-- ' + lang.name + ' edition of the ' + n.name + ' summons. Add the approved native-language text here. -->\n';
    fs.writeFileSync(path.join(dir, 'content', code + '.md'), md);
  }

  fs.writeFileSync(path.join(dir, 'site/assets/juris-emblem.svg'), emblem);
  fs.writeFileSync(path.join(dir, 'site/assets/juris-divider.svg'), divider);
  fs.writeFileSync(path.join(dir, 'site/favicon.svg'), favicon);
  fs.writeFileSync(path.join(dir, 'site/_headers'), headers);
  fs.writeFileSync(path.join(dir, 'site/styles.css'), css);

  const native = n.languages.filter((l) => l.code !== 'en');
  const html = '<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1" />\n  <title>' + esc(n.name) + '</title>\n  <meta name="description" content="' + esc(n.name + ' — ' + n.charter) + '" />\n  <link rel="icon" href="favicon.svg" type="image/svg+xml" />\n  <link rel="stylesheet" href="styles.css" />\n</head>\n<body>\n' +
    '  <header class="standalone-top">\n    <img src="assets/juris-emblem.svg" width="104" height="104" alt="" />\n    <span class="wordmark-name">JURIS</span>\n    <span class="wordmark-full">' + esc(n.name) + '</span>\n  </header>\n' +
    '  <main class="wrap page-body">\n    <p class="eyebrow">JURIS Natural Regions · Chapter ' + num + ' of 15</p>\n    <h1>' + esc(n.name) + '</h1>\n    <p class="lead">' + esc(n.place) + '</p>\n' +
    '    <dl class="meta-list">\n      <div><dt>Default interim address</dt><dd><code>' + esc(n.domain) + '</code></dd></div>\n      <div><dt>Primary founding charter</dt><dd>' + esc(n.charter) + '</dd></div>\n      <div><dt>Summons</dt><dd>' + esc(n.piece) + '</dd></div>\n      <div><dt>Languages</dt><dd>' + esc(n.languages.map((l) => l.name).join(' · ')) + '</dd></div>\n    </dl>\n' +
    (n.distinction ? '    <section class="section"><h2>Historical distinction</h2><p>' + esc(n.distinction) + '</p></section>\n' : '') +
    '    <div class="divider" role="presentation"><img src="assets/juris-divider.svg" width="480" height="48" alt="" /></div>\n' +
    '    <section class="section"><h2>This chapter</h2><p>' + esc(n.name) + ' calls for jurisdictional independence — not national independence, and not a bid for government — through Natural Law / Common Law Courts of Conscience held by individuals and indigenous tribes, by Authentic Trial by Jury.</p>\n' +
    '    <p class="note">Default interim address: <code>' + esc(n.domain) + '</code>. Any nation or local jurisdiction is free to register and connect its own independent domain' + (optionalDomain ? ' (for example <code>' + esc(optionalDomain) + '</code>)' : '') + ' whenever it wishes.</p>\n' +
    '    <p class="note">The full summons will be published here from the campaign materials' + (native.length ? ', in English and ' + esc(native.map((l) => l.name).join(' and ')) : ', in English') + '.</p></section>\n' +
    '    <p class="standalone-note">Part of JURIS Internatural — <a href="https://juris.earth/">juris.earth</a>.</p>\n  </main>\n</body>\n</html>\n';
  fs.writeFileSync(path.join(dir, 'site/index.html'), html);

  const readme = '# ' + n.name + ' — handover package\n\n' +
    '- **Chapter:** ' + n.name + ' (canonical order ' + num + ' of 15)\n' +
    '- **Default interim address:** `' + n.domain + '` (302 redirect to `' + umbrellaPath + '`)\n' +
    '- **Umbrella path:** `' + umbrellaPath + '`\n' +
    '- **Optional independent domain:** ' + (optionalDomain ? '`' + optionalDomain + '` (or any standalone domain the local chapter chooses to register)' : 'any standalone domain the local chapter chooses to register (optional)') + '\n' +
    '- **Languages:** ' + n.languages.map((l) => l.name).join(', ') + '\n\n' +
    '## What is in this folder\n\n' +
    '| Path | Purpose |\n|---|---|\n' +
    '| `chapter.json` | Chapter configuration: names, default interim subdomain, optional independent domain, languages, charter, handover settings. |\n' +
    '| `content/` | Summons text per language (Markdown). English starter plus a placeholder for each native language. |\n' +
    '| `site/` | A complete standalone static site (HTML + CSS + SVG assets + security headers). No build step required. |\n\n' +
    '## Handover\n\n' +
    'By default, `' + n.domain + '` serves as the clean, free interim address for this chapter on `juris.earth`. This folder is self-contained and does not import anything from the umbrella site, so the local people, chiefs, or kin can take over hosting or connect an independent domain whenever they wish:\n\n' +
    '1. Copy this folder into a new repository, for example `juris-' + n.slug + '`, owned by the regional team.\n' +
    '2. In the regional team\'s own Cloudflare account, create a Pages project (for example `juris-' + n.slug + '`) with no build command and output directory `site`.\n' +
    (optionalDomain ? '3. Attach `' + optionalDomain + '` (or any independent domain chosen by the chapter) as the custom domain once the regional team controls it, or keep using `' + n.domain + '` pointed to their Pages project.\n' : '3. Attach any independent domain chosen by the chapter as a custom domain, or point `' + n.domain + '` to the regional team\'s Pages project.\n') +
    '4. On the umbrella domain, `' + n.domain + '` and `juris.earth/' + n.slug + '/` can then link to, or redirect to, the regional site.\n\n' +
    'Nothing is registered, purchased, or transferred without explicit confirmation from the people responsible.\n';
  fs.writeFileSync(path.join(dir, 'README.md'), readme);
  index.push({ dir: dirName, name: n.name, domain: n.domain, optionalDomain });
}

if (!keptPackages.length || !fs.existsSync(path.join(root, 'nations/README.md'))) fs.writeFileSync(path.join(root, 'nations/README.md'),
  '# Nation handover packages\n\nAs the **default interim solution**, all fifteen natural-region chapters are reached via free subdomains on `juris.earth` (`<nation>.juris.earth`, redirecting cleanly via `302` to `https://juris.earth/<slug>/`). Each folder below is also a self-contained chapter package that can be handed over to the local teams, chiefs, or people running their own jurisdiction — and any chapter is completely free to register and connect its own independent domain whenever it wishes.\n\n| Folder | Chapter | Default interim address | Optional independent domain |\n|---|---|---|---|\n' +
  index.map((i) => '| `' + i.dir + '/` | ' + i.name + ' | `' + i.domain + '` | ' + (i.optionalDomain ? '`' + i.optionalDomain + '` (optional)' : 'Any chosen by chapter') + ' |').join('\n') +
  '\n\nRegenerate after editing `src/data/nations.ts`: `node scripts/generate-nation-packages.mjs`.\n');
if (keptPackages.length) {
  console.log('Kept', keptPackages.length, 'existing nation package(s) unchanged:', keptPackages.join(', '));
}
if (index.length || !keptPackages.length) {
  console.log('generated', index.length, 'nation packages');
}

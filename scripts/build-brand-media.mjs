#!/usr/bin/env node
/**
 * JURIS Brand Media Generator (idempotent)
 * Generates:
 *  - 1200x630 PNG social preview cards (og-juris-earth.png + 18 regional og-<slug>.png)
 *  - 180x180 PNG apple-touch-icon.png
 *  - 32x32 PNG favicon-32x32.png
 *  - site.webmanifest for juris.earth and all 18 regional subdomains
 *  - Syncs favicon.svg into public/assets/ and all 18 nations/<dir>/site/assets/
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { installPolishGuard } from './subdomain-mobile-polish.mjs';

installPolishGuard();

const execFileAsync = promisify(execFile);
const REPO = path.resolve(new URL('..', import.meta.url).pathname);
const CHROME = '/usr/bin/google-chrome';

const emblemRaw = fs.readFileSync(path.join(REPO, 'public/assets/juris-emblem.svg'), 'utf8');
const faviconSvgRaw = fs.readFileSync(path.join(REPO, 'public/favicon.svg'), 'utf8');

const emblemInnerMatch = emblemRaw.match(/<g[\s\S]*<\/g>/);
if (!emblemInnerMatch) throw new Error('Could not extract <g> from juris-emblem.svg');
const emblemInner = emblemInnerMatch[0];

const cardSealSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="320" height="320" aria-hidden="true">'
  + '<defs><radialGradient id="sealGlow" cx="50%" cy="50%" r="50%">'
  + '<stop offset="0%" stop-color="#153766" stop-opacity="0.72"/>'
  + '<stop offset="78%" stop-color="#0D284D" stop-opacity="0.45"/>'
  + '<stop offset="100%" stop-color="#0A2240" stop-opacity="0"/>'
  + '</radialGradient></defs><rect x="6.6874" y="6.6874" width="226.6253" height="226.6253" fill="url(#sealGlow)"/>'
  + emblemInner
      .replaceAll('stroke="#B08D57"', 'stroke="#C9A86C"')
      .replaceAll('stroke-width="0.5729"', 'stroke-width="0.707"')
      .replaceAll('stroke-width="0.9271"', 'stroke-width="1.143"')
      .replaceAll('stroke-width="1.5"', 'stroke-width="1.85"')
  + '</svg>';

const touchSealSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="144" height="144" aria-hidden="true">'
  + emblemInner
      .replaceAll('stroke="#B08D57"', 'stroke="#CCA96E"')
      .replaceAll('stroke-width="0.5729"', 'stroke-width="0.84"')
      .replaceAll('stroke-width="0.9271"', 'stroke-width="1.36"')
      .replaceAll('stroke-width="1.5"', 'stroke-width="2.2"')
  + '</svg>';

const favicon32SealSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="28" height="28" aria-hidden="true">'
  + emblemInner
      .replaceAll('stroke="#B08D57"', 'stroke="#D4B47A"')
      .replaceAll('stroke-width="0.5729"', 'stroke-width="2.0"')
      .replaceAll('stroke-width="0.9271"', 'stroke-width="3.2"')
      .replaceAll('stroke-width="1.5"', 'stroke-width="5.2"')
  + '</svg>';

export const REGIONS = [
  { folder: '01-alba', slug: 'alba', ogSlug: 'alba', domain: 'alba.juris.earth', headline: 'JURIS Alba', subtitleHtml: 'Scotland &middot; Alba', shortName: 'JURIS Alba', manifestName: 'JURIS Alba (Scotland) — Regional Chapter' },
  { folder: '02-england', slug: 'england', ogSlug: 'england', domain: 'england.juris.earth', headline: 'JURIS England', subtitleHtml: 'England &middot; Common Law Heritage', shortName: 'JURIS England', manifestName: 'JURIS England — Regional Chapter' },
  { folder: '03-eire', slug: 'eire', ogSlug: 'eire', domain: 'eire.juris.earth', headline: 'JURIS na hÉireann', subtitleHtml: 'Ireland &middot; Éire', shortName: 'JURIS na hÉireann', manifestName: 'JURIS na hÉireann (Ireland) — Regional Chapter' },
  { folder: '04-cymru', slug: 'cymru', ogSlug: 'cymru', domain: 'cymru.juris.earth', headline: 'JURIS Cymru', subtitleHtml: 'Wales &middot; Cymru', shortName: 'JURIS Cymru', manifestName: 'JURIS Cymru (Wales) — Regional Chapter' },
  { folder: '05-kernow', slug: 'kernow', ogSlug: 'kernow', domain: 'kernow.juris.earth', headline: 'JURIS Kernow', subtitleHtml: 'Cornwall &middot; Kernow', shortName: 'JURIS Kernow', manifestName: 'JURIS Kernow (Cornwall) — Regional Chapter' },
  { folder: '06-mannin', slug: 'mannin', ogSlug: 'mannin', domain: 'mannin.juris.earth', headline: 'JURIS Ellan Vannin', subtitleHtml: 'Isle of Man &middot; Mannin', shortName: 'JURIS Mannin', manifestName: 'JURIS Ellan Vannin (Isle of Man) — Regional Chapter' },
  { folder: '07-breizh', slug: 'breizh', ogSlug: 'breizh', domain: 'breizh.juris.earth', headline: 'JURIS Breizh', subtitleHtml: 'Brittany &middot; Breizh', shortName: 'JURIS Breizh', manifestName: 'JURIS Breizh (Brittany) — Regional Chapter' },
  { folder: '08-euskal-herria', slug: 'euskal-herria', ogSlug: 'euskal-herria', domain: 'euskal-herria.juris.earth', headline: 'JURIS Euskal Herria', subtitleHtml: 'Basque Country &middot; Euskal Herria', shortName: 'JURIS Euskal Herria', manifestName: 'JURIS Euskal Herria (Basque Country) — Regional Chapter' },
  { folder: '09-catalunya', slug: 'catalunya', ogSlug: 'catalunya', domain: 'catalunya.juris.earth', headline: 'JURIS Catalunya', subtitleHtml: 'Catalunya &amp; València', shortName: 'JURIS Catalunya', manifestName: 'JURIS Catalunya & València — Regional Chapter' },
  { folder: '10-picts', slug: 'picts', ogSlug: 'picts', domain: 'picts.juris.earth', headline: 'JURIS Picts', subtitleHtml: 'The Pictish Peoples', shortName: 'JURIS Picts', manifestName: 'JURIS Picts — Regional Chapter' },
  { folder: '11-gauls', slug: 'gauls', ogSlug: 'gauls', domain: 'gauls.juris.earth', headline: 'JURIS Gauls', subtitleHtml: 'Gaul &middot; Gaule', shortName: 'JURIS Gauls', manifestName: 'JURIS Gauls — Regional Chapter' },
  { folder: '12-occitania', slug: 'occitania', ogSlug: 'occitania', domain: 'occitania.juris.earth', headline: 'JURIS Occitània', subtitleHtml: 'Occitània &middot; Cathars', shortName: 'JURIS Occitània', manifestName: 'JURIS Occitània — Regional Chapter' },
  { folder: '13-celtiberians', slug: 'celtiberians', ogSlug: 'celtiberians', domain: 'celtiberians.juris.earth', headline: 'JURIS Celtiberians', subtitleHtml: 'Celtiberia &amp; Galicia', shortName: 'JURIS Celtiberians', manifestName: 'JURIS Celtiberians — Regional Chapter' },
  { folder: '14-lepontii', slug: 'lepontii', ogSlug: 'lepontii', domain: 'lepontii.juris.earth', headline: 'JURIS Lepontii', subtitleHtml: 'The Alpine Valleys', shortName: 'JURIS Lepontii', manifestName: 'JURIS Lepontii — Regional Chapter' },
  { folder: '15-galatians', slug: 'galatians', ogSlug: 'galatians', domain: 'galatians.juris.earth', headline: 'JURIS Galatians', subtitleHtml: 'Galatia &middot; Galatya', shortName: 'JURIS Galatians', manifestName: 'JURIS Galatians — Regional Chapter' },
  { folder: '16-theholyland', slug: 'theholyland', ogSlug: 'holyland', domain: 'holyland.juris.earth', headline: 'JURIS Holy Land', subtitleHtml: '<span class="ar" dir="rtl" lang="ar">الأرض المقدسة</span> <span class="sep">&middot;</span> <span class="he" dir="rtl" lang="he">הארץ הקדושה</span>', shortName: 'JURIS Holy Land', manifestName: 'JURIS Holy Land — Regional Chapter' },
  { folder: '17-panjab', slug: 'panjab', ogSlug: 'panjab', domain: 'panjab.juris.earth', headline: 'JURIS Panjab', subtitleHtml: '<span class="pa" lang="pa">ਪੰਜਾਬ</span> <span class="sep">&middot;</span> The Land of the Five Rivers', shortName: 'JURIS Panjab', manifestName: 'JURIS Panjab — Regional Chapter' },
  { folder: '18-texas', slug: 'texas', ogSlug: 'texas', domain: 'texas.juris.earth', headline: 'JURIS Texas', subtitleHtml: 'Texas &middot; Tejas', shortName: 'JURIS Texas', manifestName: 'JURIS Texas — Regional Chapter' },
];

function buildCardHtml({ eyebrow, headline, subtitleHtml, tagline, domain, isUmbrella = false }) {
  const headlineSize = isUmbrella ? 84 : (headline.length > 18 ? 48 : headline.length > 15 ? 52 : 58);
  const subtitleSize = isUmbrella ? 31 : 27;
  const headlineFont = isUmbrella ? "'Cinzel', 'Cormorant Garamond', Georgia, serif" : "'EB Garamond', 'Cormorant Garamond', Georgia, serif";
  const headlineTrack = isUmbrella ? '0.10em' : '0.01em';
  return [
    '<!doctype html><html lang="en"><head><meta charset="utf-8" /><style>',
    '* { box-sizing: border-box; margin: 0; padding: 0; }',
    'html, body { width: 1200px; height: 630px; overflow: hidden; background: #0A2240; color: #F8F7F4; -webkit-font-smoothing: antialiased; }',
    '.canvas { position: relative; width: 1200px; height: 630px; background: radial-gradient(circle at 24% 50%, rgba(25, 62, 112, 0.58) 0%, rgba(10, 34, 64, 0.94) 55%, #071A33 100%); display: flex; align-items: center; padding: 56px 76px; }',
    '.frame-outer { position: absolute; inset: 22px; border: 1.5px solid rgba(176, 141, 87, 0.68); pointer-events: none; }',
    '.frame-inner { position: absolute; inset: 30px; border: 0.75px solid rgba(176, 141, 87, 0.30); pointer-events: none; }',
    '.corner { position: absolute; width: 16px; height: 16px; border-color: #C9A86C; border-style: solid; pointer-events: none; }',
    '.c-tl { top: 18px; left: 18px; border-width: 2.5px 0 0 2.5px; }',
    '.c-tr { top: 18px; right: 18px; border-width: 2.5px 2.5px 0 0; }',
    '.c-bl { bottom: 18px; left: 18px; border-width: 0 0 2.5px 2.5px; }',
    '.c-br { bottom: 18px; right: 18px; border-width: 0 2.5px 2.5px 0; }',
    '.seal-col { flex: 0 0 368px; display: flex; align-items: center; justify-content: center; padding-right: 18px; }',
    '.divider { flex: 0 0 1px; height: 368px; background: linear-gradient(to bottom, rgba(176, 141, 87, 0) 0%, rgba(176, 141, 87, 0.55) 18%, rgba(176, 141, 87, 0.55) 82%, rgba(176, 141, 87, 0) 100%); margin-right: 52px; }',
    '.copy-col { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; justify-content: center; }',
    ".eyebrow { font-family: 'Cinzel', 'Cormorant SC', 'EB Garamond', Georgia, serif; font-size: 16px; font-weight: 600; letter-spacing: 0.24em; text-transform: uppercase; color: #C9A86C; margin-bottom: 18px; }",
    '.headline { font-family: ' + headlineFont + '; font-size: ' + headlineSize + 'px; font-weight: 600; line-height: 1.06; letter-spacing: ' + headlineTrack + '; color: #F8F7F4; margin-bottom: 16px; }',
    ".subtitle { font-family: 'EB Garamond', 'Cormorant Garamond', Georgia, serif; font-size: " + subtitleSize + 'px; font-weight: 400; line-height: 1.32; color: #EAE4D7; margin-bottom: 18px; }',
    ".subtitle .pa { font-family: 'Mukta Mahee', sans-serif; font-weight: 500; font-size: 26px; }",
    ".subtitle .ar { font-family: 'Noto Naskh Arabic', serif; font-weight: 500; font-size: 29px; }",
    ".subtitle .he { font-family: 'Frank Ruhl Libre', 'David Libre', serif; font-weight: 500; font-size: 29px; }",
    '.subtitle .sep { color: #C9A86C; margin: 0 8px; }',
    ".tagline { font-family: 'EB Garamond', Georgia, serif; font-size: 22px; font-weight: 400; line-height: 1.35; color: #C7BFAF; margin-bottom: 26px; }",
    '.rule { width: 108px; height: 1.5px; background: #B08D57; margin-bottom: 22px; }',
    ".domain { font-family: 'Cinzel', 'EB Garamond', Georgia, serif; font-size: 21px; font-weight: 600; letter-spacing: 0.10em; color: #D2B37A; }",
    '</style></head><body><div class="canvas">',
    '<div class="frame-outer"></div><div class="frame-inner"></div>',
    '<div class="corner c-tl"></div><div class="corner c-tr"></div><div class="corner c-bl"></div><div class="corner c-br"></div>',
    '<div class="seal-col">' + cardSealSvg + '</div>',
    '<div class="divider"></div>',
    '<div class="copy-col">',
    '<div class="eyebrow">' + eyebrow + '</div>',
    '<div class="headline">' + headline + '</div>',
    '<div class="subtitle">' + subtitleHtml + '</div>',
    '<div class="tagline">' + tagline + '</div>',
    '<div class="rule"></div>',
    '<div class="domain">' + domain + '</div>',
    '</div></div></body></html>',
  ].join('\n');
}

function buildIconHtml(size, sealSvg, withRing) {
  return [
    '<!doctype html><html lang="en"><head><meta charset="utf-8" /><style>',
    '* { box-sizing: border-box; margin: 0; padding: 0; }',
    'html, body { width: ' + size + 'px; height: ' + size + 'px; overflow: hidden; background: #0A2240; }',
    '.wrap { position: relative; width: ' + size + 'px; height: ' + size + 'px; background: radial-gradient(circle at 50% 50%, #123159 0%, #0A2240 72%, #071930 100%); display: flex; align-items: center; justify-content: center; }',
    withRing ? '.ring { position: absolute; inset: 10px; border: 1px solid rgba(176, 141, 87, 0.45); }' : '',
    '</style></head><body><div class="wrap">',
    withRing ? '<div class="ring"></div>' : '',
    sealSvg,
    '</div></body></html>',
  ].join('\n');
}

async function renderHtmlToPng(html, outPng, width, height, tmpDir) {
  const baseName = path.basename(outPng, '.png') + '-' + Math.random().toString(36).slice(2, 8);
  const htmlPath = path.join(tmpDir, baseName + '.html');
  const userDataDir = path.join(tmpDir, 'profile-' + baseName);
  fs.writeFileSync(htmlPath, html, 'utf8');
  await execFileAsync(CHROME, [
    '--headless',
    '--no-sandbox',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=' + width + ',' + height,
    '--screenshot=' + outPng,
    'file://' + htmlPath,
  ], { timeout: 30000 });
}

async function runPool(items, concurrency, fn) {
  let idx = 0;
  const workers = Array.from({ length: concurrency }, async () => {
    while (idx < items.length) {
      const i = idx++;
      await fn(items[i], i);
    }
  });
  await Promise.all(workers);
}

function buildManifest(name, shortName) {
  return JSON.stringify({
    name,
    short_name: shortName,
    start_url: '/',
    display: 'browser',
    background_color: '#0A2240',
    theme_color: '#0A2240',
    icons: [
      { src: '/assets/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { src: '/assets/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/assets/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  }, null, 2) + '\n';
}

async function main() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'juris-brand-media-'));
  try {
    const publicAssets = path.join(REPO, 'public/assets');
    fs.mkdirSync(publicAssets, { recursive: true });

    const jobs = [
      {
        label: 'og-juris-earth.png',
        html: buildCardHtml({
          eyebrow: 'JURIS &middot; INTERNATURAL',
          headline: 'JURIS',
          subtitleHtml: 'Jurors&rsquo; United Referenda of Indigenous Sovereigns',
          tagline: 'Natural Law &middot; Authentic Trial by Jury',
          domain: 'juris.earth',
          isUmbrella: true,
        }),
        outPng: path.join(publicAssets, 'og-juris-earth.png'),
        width: 1200,
        height: 630,
      },
      {
        label: 'og-arms.png',
        html: buildCardHtml({
          eyebrow: 'JURIS INTERNATURAL &middot; THE THREE MAIN LAWS',
          headline: 'The Right to Bear Arms',
          subtitleHtml: 'The Law That Protects the Body &middot; Jurors&rsquo; United Referenda of Indigenous Sovereigns',
          tagline: 'Natural Law &middot; Authentic Trial by Jury',
          domain: 'arms.juris.earth',
          isUmbrella: false,
        }),
        outPng: path.join(publicAssets, 'og-arms.png'),
        width: 1200,
        height: 630,
      },
      {
        label: 'og-trust.png',
        html: buildCardHtml({
          eyebrow: 'JURIS INTERNATURAL &middot; THE THREE MAIN LAWS',
          headline: 'Private Trust Law',
          subtitleHtml: 'The Law That Protects Property &middot; Jurors&rsquo; United Referenda of Indigenous Sovereigns',
          tagline: 'Natural Law &middot; Authentic Trial by Jury',
          domain: 'trust.juris.earth',
          isUmbrella: false,
        }),
        outPng: path.join(publicAssets, 'og-trust.png'),
        width: 1200,
        height: 630,
      },
      {
        label: 'apple-touch-icon.png',
        html: buildIconHtml(180, touchSealSvg, false),
        outPng: path.join(publicAssets, 'apple-touch-icon.png'),
        width: 180,
        height: 180,
      },
      {
        label: 'favicon-32x32.png',
        html: buildIconHtml(32, favicon32SealSvg, false),
        outPng: path.join(publicAssets, 'favicon-32x32.png'),
        width: 32,
        height: 32,
      },
      ...REGIONS.map((r) => ({
        label: 'og-' + r.ogSlug + '.png',
        html: buildCardHtml({
          eyebrow: 'JURIS REGIONAL CHAPTER',
          headline: r.headline,
          subtitleHtml: r.subtitleHtml,
          tagline: 'Jurors&rsquo; United Referenda of Indigenous Sovereigns',
          domain: r.domain,
          isUmbrella: false,
        }),
        outPng: path.join(publicAssets, 'og-' + r.ogSlug + '.png'),
        width: 1200,
        height: 630,
      })),
    ];

    const onlyArms = process.argv.includes('--only=arms');
    const onlyTrust = process.argv.includes('--only=trust');
    const activeJobs = onlyArms
      ? jobs.filter((j) => j.label === 'og-arms.png')
      : onlyTrust
        ? jobs.filter((j) => j.label === 'og-trust.png')
        : jobs;

    await runPool(activeJobs, 2, async (job) => {
      await renderHtmlToPng(job.html, job.outPng, job.width, job.height, tmpDir);
    });

    // Optional Pillow PNG quantization/optimization pass (~130 KB crisp indexed PNGs)
    try {
      const pngPaths = activeJobs.map((j) => j.outPng);
      await execFileAsync('python3', ['-c', [
        'from PIL import Image',
        'for p in ' + JSON.stringify(pngPaths) + ':',
        '  im = Image.open(p).convert("RGB")',
        '  im.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).save(p, format="PNG", optimize=True)',
      ].join('\n')]);
    } catch {}

    // Sync subdomains/arms/site/assets/ + site.webmanifest
    if (!onlyTrust) {
      const armsSiteDir = path.join(REPO, 'subdomains/arms/site');
      const armsAssetsDir = path.join(armsSiteDir, 'assets');
      fs.mkdirSync(armsAssetsDir, { recursive: true });
      fs.copyFileSync(path.join(publicAssets, 'og-arms.png'), path.join(armsAssetsDir, 'og-arms.png'));
      fs.copyFileSync(path.join(publicAssets, 'favicon.svg'), path.join(armsAssetsDir, 'favicon.svg'));
      fs.copyFileSync(path.join(publicAssets, 'favicon-32x32.png'), path.join(armsAssetsDir, 'favicon-32x32.png'));
      fs.copyFileSync(path.join(publicAssets, 'apple-touch-icon.png'), path.join(armsAssetsDir, 'apple-touch-icon.png'));
      fs.writeFileSync(
        path.join(armsSiteDir, 'site.webmanifest'),
        buildManifest('JURIS — The Right to Bear Arms', 'JURIS Arms'),
        'utf8'
      );
    }

    // Sync subdomains/trust/site/assets/ + site.webmanifest
    if (!onlyArms) {
      const trustSiteDir = path.join(REPO, 'subdomains/trust/site');
      const trustAssetsDir = path.join(trustSiteDir, 'assets');
      fs.mkdirSync(trustAssetsDir, { recursive: true });
      if (fs.existsSync(path.join(publicAssets, 'og-trust.png'))) {
        fs.copyFileSync(path.join(publicAssets, 'og-trust.png'), path.join(trustAssetsDir, 'og-trust.png'));
      }
      fs.copyFileSync(path.join(publicAssets, 'favicon.svg'), path.join(trustAssetsDir, 'favicon.svg'));
      fs.copyFileSync(path.join(publicAssets, 'favicon-32x32.png'), path.join(trustAssetsDir, 'favicon-32x32.png'));
      fs.copyFileSync(path.join(publicAssets, 'apple-touch-icon.png'), path.join(trustAssetsDir, 'apple-touch-icon.png'));
      fs.writeFileSync(
        path.join(trustSiteDir, 'site.webmanifest'),
        buildManifest('JURIS — Private Trust Law', 'JURIS Trust'),
        'utf8'
      );
    }

    if (!onlyArms && !onlyTrust) {
      fs.writeFileSync(path.join(publicAssets, 'favicon.svg'), faviconSvgRaw, 'utf8');
      fs.writeFileSync(
        path.join(REPO, 'public/site.webmanifest'),
        buildManifest("JURIS — Jurors' United Referenda of Indigenous Sovereigns", 'JURIS'),
        'utf8'
      );

      for (const r of REGIONS) {
        const siteDir = path.join(REPO, 'nations', r.folder, 'site');
        const siteAssets = path.join(siteDir, 'assets');
        fs.mkdirSync(siteAssets, { recursive: true });
        fs.copyFileSync(path.join(publicAssets, 'og-' + r.ogSlug + '.png'), path.join(siteAssets, 'og-' + r.ogSlug + '.png'));
        fs.copyFileSync(path.join(publicAssets, 'favicon.svg'), path.join(siteAssets, 'favicon.svg'));
        fs.copyFileSync(path.join(publicAssets, 'favicon-32x32.png'), path.join(siteAssets, 'favicon-32x32.png'));
        fs.copyFileSync(path.join(publicAssets, 'apple-touch-icon.png'), path.join(siteAssets, 'apple-touch-icon.png'));
        fs.writeFileSync(path.join(siteDir, 'site.webmanifest'), buildManifest(r.manifestName, r.shortName), 'utf8');
      }
    }

    const stats = activeJobs.map((j) => ({
      file: j.label,
      bytes: fs.statSync(j.outPng).size,
      kb: (fs.statSync(j.outPng).size / 1024).toFixed(1),
    }));
    console.log(JSON.stringify({ generated: stats.length, totalKB: (stats.reduce((a, b) => a + b.bytes, 0) / 1024).toFixed(1), stats }, null, 2));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

if (import.meta.url === 'file://' + process.argv[1]) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

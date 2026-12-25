#!/usr/bin/env node
/**
 * build-regional-404.mjs
 *
 * Generates clean, stately civic-editorial 404.html pages for all 18 standalone
 * JURIS regional subdomains (nations/01-alba through nations/18-texas),
 * reading each region's own index.html to preserve its exact header, zero-JS
 * JURIS Regions dropdown, language links, and footer — with all local asset and
 * page paths converted to root-relative (/...) so Cloudflare Pages renders them
 * cleanly from any nested missing URL.
 *
 * Also appends minimal .error-404* styles idempotently to each region's styles.css
 * (zero inline styles, zero scripts, strict CSP compliant).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { installPolishGuard } from './subdomain-mobile-polish.mjs';

installPolishGuard();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const NATIONS_DIR = path.join(ROOT, "nations");

const ERROR_404_CSS_MARKER = "/* ---------- Regional 404 Not Found Page ---------- */";
const ERROR_404_CSS = [
  "",
  ERROR_404_CSS_MARKER,
  ".error-404 {",
  "  padding-block: clamp(3.5rem, 8vw, 6.25rem);",
  "  background: var(--ivory, #f8f7f4);",
  "}",
  ".error-404-card {",
  "  max-width: 42rem;",
  "  margin-inline: auto;",
  "  padding: clamp(2rem, 5vw, 3.25rem) clamp(1.5rem, 4vw, 2.75rem);",
  "  background: var(--white, #ffffff);",
  "  border: 1px solid var(--line, #d8d3c8);",
  "  border-top: 3px solid var(--gold, #b08d57);",
  "  text-align: center;",
  "}",
  ".error-404-seal {",
  "  display: block;",
  "  width: 88px;",
  "  height: 88px;",
  "  margin: 0 auto var(--s-4, 1.5rem);",
  "}",
  ".error-404-eyebrow {",
  "  margin: 0 0 var(--s-2, 0.65rem);",
  "  color: var(--gold, #b08d57);",
  "  font-size: var(--t--1, 0.8rem);",
  "  font-weight: 700;",
  "  letter-spacing: 0.24em;",
  "  text-transform: uppercase;",
  "}",
  ".error-404-title {",
  "  margin: 0 0 var(--s-3, 1rem);",
  "  font-family: var(--serif, Georgia, serif);",
  "  font-size: clamp(1.7rem, 3.5vw, 2.3rem);",
  "  line-height: 1.22;",
  "  color: var(--navy, #0a2240);",
  "}",
  ".error-404-copy {",
  "  margin: 0 auto var(--s-5, 2rem);",
  "  max-width: 34rem;",
  "  font-size: 1.02rem;",
  "  line-height: 1.65;",
  "  color: var(--ink-soft, #343d4b);",
  "}",
  ".error-404-actions {",
  "  display: flex;",
  "  flex-wrap: wrap;",
  "  justify-content: center;",
  "  gap: 0.75rem 1rem;",
  "  margin: 0 0 var(--s-4, 1.5rem);",
  "}",
  ".error-404-btn-primary,",
  ".error-404-btn-secondary {",
  "  display: inline-block;",
  "  padding: 0.75rem 1.35rem;",
  "  font-size: var(--t--1, 0.8rem);",
  "  font-weight: 700;",
  "  letter-spacing: 0.14em;",
  "  text-transform: uppercase;",
  "  text-decoration: none;",
  "  border: 1px solid var(--gold, #b08d57);",
  "}",
  ".error-404-btn-primary {",
  "  background: var(--navy, #0a2240);",
  "  border-color: var(--navy, #0a2240);",
  "  color: var(--white, #ffffff);",
  "}",
  ".error-404-btn-primary:hover,",
  ".error-404-btn-primary:focus-visible {",
  "  background: var(--gold, #b08d57);",
  "  border-color: var(--gold, #b08d57);",
  "  color: var(--navy, #0a2240);",
  "}",
  ".error-404-btn-secondary {",
  "  background: transparent;",
  "  color: var(--navy, #0a2240);",
  "}",
  ".error-404-btn-secondary:hover,",
  ".error-404-btn-secondary:focus-visible {",
  "  background: var(--ivory, #f8f7f4);",
  "  border-color: var(--navy, #0a2240);",
  "}",
  ".error-404-sublinks {",
  "  display: flex;",
  "  flex-wrap: wrap;",
  "  justify-content: center;",
  "  gap: 0.5rem 1.25rem;",
  "  margin: 0;",
  "  padding-top: var(--s-4, 1.25rem);",
  "  border-top: 1px solid var(--line, #d8d3c8);",
  "  font-size: 0.92rem;",
  "  color: var(--muted, #5c6370);",
  "}",
  ".error-404-sublinks a {",
  "  color: var(--navy, #0a2240);",
  "  text-decoration: underline;",
  "  text-underline-offset: 0.2em;",
  "}",
  ".error-404-sublinks a:hover,",
  ".error-404-sublinks a:focus-visible {",
  "  color: var(--gold, #b08d57);",
  "}",
  ""
].join("\n");

function toRootRelative(htmlFragment) {
  return htmlFragment.replace(/(href|src)="([^"]+)"/g, (match, attr, val) => {
    if (
      val.startsWith("/") ||
      val.startsWith("https://") ||
      val.startsWith("http://") ||
      val.startsWith("mailto:") ||
      val.startsWith("#")
    ) {
      return match;
    }
    const cleaned = val.replace(/^\.\//, "");
    return attr + "=\"/" + cleaned + "\"";
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function extractNativeEditions(headerHtml) {
  const langNav = (headerHtml.match(/<nav class="lang-switch"[^>]*>([\s\S]*?)<\/nav>/) || [])[1] || "";
  const editions = [];
  for (const m of langNav.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    const attrs = m[1];
    const href = (attrs.match(/href="([^"]+)"/) || [])[1] || "";
    const lang = (attrs.match(/\blang="([^"]+)"/) || [])[1] || "";
    const hreflang = (attrs.match(/hreflang="([^"]+)"/) || [])[1] || lang;
    const text = m[2].replace(/<[^>]+>/g, "").trim();
    if (!href || href === "/" || lang === "en") continue;
    editions.push({
      href: href.startsWith("/") ? href : "/" + href.replace(/^\.\//, ""),
      lang,
      hreflang,
      text,
      rtl: lang === "ar" || lang === "he",
    });
  }
  return editions;
}

const nationDirs = fs
  .readdirSync(NATIONS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^\d{2}-/.test(d.name))
  .map((d) => d.name)
  .sort();

let generated = 0;
let cssUpdated = 0;

for (const slug of nationDirs) {
  const siteDir = path.join(NATIONS_DIR, slug, "site");
  const indexPath = path.join(siteDir, "index.html");
  const cssPath = path.join(siteDir, "styles.css");
  const outPath = path.join(siteDir, "404.html");

  if (!fs.existsSync(indexPath)) {
    throw new Error("Missing index.html in " + siteDir);
  }

  const indexHtml = fs.readFileSync(indexPath, "utf8");

  const canonical = (indexHtml.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (!canonical) throw new Error("Missing canonical URL in " + indexPath);
  const domain = new URL(canonical).hostname;

  const rawWordmark = (indexHtml.match(/<span class="header-wordmark-name">([^<]+)<\/span>/) || [])[1] || "";
  const cleanWordmark = rawWordmark
    .replace(/&middot;|·/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const shortName = cleanWordmark.replace(/^JURIS\s+/i, "").trim();
  const displayName = "JURIS " + shortName;

  const rawHeader = (indexHtml.match(/<header class="site-header">[\s\S]*?<\/header>/) || [])[0];
  const rawFooter = (indexHtml.match(/<footer class="site-footer">[\s\S]*?<\/footer>/) || [])[0];
  if (!rawHeader || !rawFooter) {
    throw new Error("Missing header or footer in " + indexPath);
  }

  const header = toRootRelative(rawHeader).replace(
    /<a class="lang-pill is-active" href="\/"([^>]*)aria-current="page"([^>]*)>/
    , "<a class=\"lang-pill\" href=\"/\"$1$2>"
  ).replace(/\s+>/g, ">");
  const footer = toRootRelative(rawFooter);

  const nativeEditions = extractNativeEditions(header);

  const sublinks = [
    "<a href=\"/#historic-records\">Historic Records</a>",
    ...nativeEditions.map((ed) => {
      const dirAttr = ed.rtl ? " dir=\"rtl\"" : "";
      const langAttr = ed.lang ? " lang=\"" + escapeHtml(ed.lang) + "\" hreflang=\"" + escapeHtml(ed.hreflang) + "\"" : "";
      return "<a href=\"" + escapeHtml(ed.href) + "\"" + langAttr + dirAttr + ">" + escapeHtml(ed.text) + " Edition</a>";
    }),
    "<a href=\"https://juris.earth/juris-regions/\">All 18 JURIS Regions</a>",
  ];

  const html = [
    "<!doctype html>",
    "<html lang=\"en\">",
    "<head>",
    "  <meta charset=\"utf-8\" />",
    "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />",
    "  <meta name=\"robots\" content=\"noindex, follow\" />",
    "  <title>Page Not Found — " + escapeHtml(displayName) + "</title>",
    "  <meta name=\"description\" content=\"The requested page could not be found on " + escapeHtml(domain) + ", a standalone regional seat of JURIS Internatural.\" />",
    "  <meta name=\"theme-color\" content=\"#0A2240\" />",
    "  <meta name=\"color-scheme\" content=\"light\" />",
    "  <link rel=\"icon\" type=\"image/svg+xml\" href=\"/assets/favicon.svg\" />",
    "  <link rel=\"icon\" type=\"image/png\" sizes=\"32x32\" href=\"/assets/favicon-32x32.png\" />",
    "  <link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"/assets/apple-touch-icon.png\" />",
    "  <link rel=\"manifest\" href=\"/site.webmanifest\" />",
    "  <meta property=\"og:type\" content=\"website\" />",
    "  <meta property=\"og:site_name\" content=\"JURIS — Jurors' United Referenda of Indigenous Sovereigns\" />",
    "  <meta property=\"og:title\" content=\"Page Not Found — " + escapeHtml(displayName) + "\" />",
    "  <meta property=\"og:description\" content=\"The requested page could not be found on " + escapeHtml(domain) + ", a standalone regional seat of JURIS Internatural.\" />",
    "  <meta property=\"og:url\" content=\"https://" + escapeHtml(domain) + "/\" />",
    "  <meta property=\"og:locale\" content=\"en_GB\" />",
    "  <meta property=\"og:image\" content=\"https://" + escapeHtml(domain) + "/assets/og-" + escapeHtml(domain.split('.')[0]) + ".png\" />",
    "  <meta property=\"og:image:type\" content=\"image/png\" />",
    "  <meta property=\"og:image:width\" content=\"1200\" />",
    "  <meta property=\"og:image:height\" content=\"630\" />",
    "  <meta property=\"og:image:alt\" content=\"" + escapeHtml(displayName) + " (" + escapeHtml(domain) + ") — Regional Chapter of JURIS, Jurors' United Referenda of Indigenous Sovereigns\" />",
    "  <meta name=\"twitter:card\" content=\"summary_large_image\" />",
    "  <meta name=\"twitter:title\" content=\"Page Not Found — " + escapeHtml(displayName) + "\" />",
    "  <meta name=\"twitter:description\" content=\"The requested page could not be found on " + escapeHtml(domain) + ", a standalone regional seat of JURIS Internatural.\" />",
    "  <meta name=\"twitter:image\" content=\"https://" + escapeHtml(domain) + "/assets/og-" + escapeHtml(domain.split('.')[0]) + ".png\" />",
    "  <meta name=\"twitter:image:alt\" content=\"" + escapeHtml(displayName) + " (" + escapeHtml(domain) + ") — Regional Chapter of JURIS, Jurors' United Referenda of Indigenous Sovereigns\" />",
    "  <link rel=\"stylesheet\" href=\"/styles.css\" />",
    "</head>",
    "<body>",
    "  <a class=\"skip-link\" href=\"#main\">Skip to content</a>",
    "  " + header,
    "  <main id=\"main\">",
    "    <section class=\"error-404\" aria-labelledby=\"error-404-heading\">",
    "      <div class=\"wrap\">",
    "        <div class=\"error-404-card\">",
    "          <img class=\"error-404-seal\" src=\"/assets/juris-archive-seal.svg\" width=\"88\" height=\"88\" alt=\"JURIS Sacred Geometry Seal\" />",
    "          <p class=\"error-404-eyebrow\">404 &middot; Not Found</p>",
    "          <h1 id=\"error-404-heading\" class=\"error-404-title\">This page could not be found</h1>",
    "          <p class=\"error-404-copy\">",
    "            The requested address does not exist on <strong>" + escapeHtml(domain) + "</strong>. Return to the",
    "            " + escapeHtml(displayName) + " regional proclamation and historic records, or visit the central",
    "            JURIS Internatural hub at <strong>juris.earth</strong>.",
    "          </p>",
    "          <div class=\"error-404-actions\">",
    "            <a class=\"error-404-btn-primary\" href=\"/\">Return to " + escapeHtml(displayName) + "</a>",
    "            <a class=\"error-404-btn-secondary\" href=\"https://juris.earth/\">JURIS Internatural Hub</a>",
    "          </div>",
    "          <nav class=\"error-404-sublinks\" aria-label=\"Regional navigation\">",
    "            " + sublinks.join("\n            "),
    "          </nav>",
    "        </div>",
    "      </div>",
    "    </section>",
    "  </main>",
    "  " + footer,
    "</body>",
    "</html>",
    ""
  ].join("\n");

  fs.writeFileSync(outPath, html, "utf8");
  generated += 1;

  if (fs.existsSync(cssPath)) {
    const css = fs.readFileSync(cssPath, "utf8");
    if (!css.includes(ERROR_404_CSS_MARKER)) {
      const updated = css.trimEnd() + "\n" + ERROR_404_CSS;
      fs.writeFileSync(cssPath, updated, "utf8");
      cssUpdated += 1;
    }
  }
}

console.log("Generated " + generated + " regional 404.html pages; updated " + cssUpdated + " styles.css files.");

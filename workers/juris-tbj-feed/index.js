/**
 * JURIS Trial by Jury Dispatches — Zero-JS Cloudflare Worker
 *
 * Intercepts GET requests to https://juris.earth/trial-by-jury/ (and /trial-by-jury),
 * fetches 5 curated Substack RSS feeds in parallel with a 15-minute edge cache,
 * sanitizes all output, and injects static HTML cards into #substack-feed-slots
 * via HTMLRewriter while preserving all origin security headers (script-src 'none').
 */

export const FEEDS = [
  {
    name: "Will Keyte",
    site: "https://willkeyte.substack.com/",
    url: "https://willkeyte.substack.com/feed",
  },
  {
    name: "The Democracy Defined Campaign",
    site: "https://democracydefinedcampaign.substack.com/",
    url: "https://democracydefinedcampaign.substack.com/feed",
  },
  {
    name: "Calvin Perrins",
    site: "https://calvinperrins.substack.com/",
    url: "https://calvinperrins.substack.com/feed",
  },
  {
    name: "LouWeazel",
    site: "https://lou1235597.substack.com/",
    url: "https://lou1235597.substack.com/feed",
  },
  {
    name: "Doc Malik Honest Health",
    site: "https://docmalik.substack.com/",
    url: "https://docmalik.substack.com/feed",
  },
];

export const MAX_PER_FEED = 3;
export const CACHE_TTL_SECONDS = 900; // 15 minutes
export const FETCH_TIMEOUT_MS = 4000;
export const EXCERPT_MAX_CHARS = 180;
const CACHE_KEY_URL = "https://juris.earth/__internal/tbj-feed-cache-v1";
const USER_AGENT = "JURIS-Dispatches/1.0 (+https://juris.earth/trial-by-jury/)";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const NAMED_ENTITIES = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  mdash: "\u2014",
  ndash: "\u2013",
  hellip: "\u2026",
  lsquo: "\u2018",
  rsquo: "\u2019",
  ldquo: "\u201C",
  rdquo: "\u201D",
  middot: "\u00B7",
  bull: "\u2022",
  copy: "\u00A9",
  reg: "\u00AE",
  trade: "\u2122",
};

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function decodeEntities(str) {
  return String(str).replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (match, entity) => {
    if (entity.startsWith("#x") || entity.startsWith("#X")) {
      const code = parseInt(entity.slice(2), 16);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : "";
    }
    if (entity.startsWith("#")) {
      const code = parseInt(entity.slice(1), 10);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : "";
    }
    const lower = entity.toLowerCase();
    return Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, lower) ? NAMED_ENTITIES[lower] : match;
  });
}

function unwrapCdata(raw) {
  return String(raw)
    .trim()
    .replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, "$1")
    .trim();
}

function extractTag(block, tagName) {
  const re = new RegExp("<" + tagName + "(?:\\s[^>]*)?>([\\s\\S]*?)<\\/" + tagName + ">", "i");
  const m = re.exec(block);
  return m ? unwrapCdata(m[1]) : "";
}

function stripTagsAndCollapse(raw) {
  const decoded = decodeEntities(raw);
  const noBlocks = decoded.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ");
  const noTags = noBlocks.replace(/<[^>]*>/g, " ");
  // Decode a second time in case feed double-encoded entities inside CDATA/HTML
  return decodeEntities(noTags).replace(/\s+/g, " ").trim();
}

export function truncateExcerpt(text, maxChars = EXCERPT_MAX_CHARS) {
  if (!text) return "";
  if (text.length <= maxChars) return text;
  const sliced = text.slice(0, maxChars);
  const lastSpace = sliced.lastIndexOf(" ");
  const boundary = lastSpace > Math.floor(maxChars * 0.6) ? sliced.slice(0, lastSpace) : sliced;
  return boundary.replace(/[,;:.!?\-]+$/, "").trim() + "\u2026";
}

function isValidHttpsUrl(raw) {
  if (!raw || typeof raw !== "string") return false;
  const trimmed = raw.trim();
  if (!trimmed.startsWith("https://")) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function formatPostDate(timestamp) {
  const d = new Date(timestamp);
  if (Number.isNaN(d.getTime())) return "";
  const day = d.getUTCDate();
  const mon = MONTHS[d.getUTCMonth()];
  const year = d.getUTCFullYear();
  return day + " " + mon + " " + year;
}

export function formatUtcTimestamp(date) {
  const day = String(date.getUTCDate()).padStart(2, "0");
  const mon = MONTHS[date.getUTCMonth()];
  const year = date.getUTCFullYear();
  const hh = String(date.getUTCHours()).padStart(2, "0");
  const mm = String(date.getUTCMinutes()).padStart(2, "0");
  return day + " " + mon + " " + year + ", " + hh + ":" + mm + " UTC";
}

export function parseRssItems(xml, feedMeta) {
  const items = [];
  const itemRe = /<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi;
  let match;
  while ((match = itemRe.exec(xml)) !== null) {
    const block = match[1];
    const rawLink = decodeEntities(extractTag(block, "link")).trim();
    if (!isValidHttpsUrl(rawLink)) continue;

    const rawTitle = extractTag(block, "title");
    const title = stripTagsAndCollapse(rawTitle);
    if (!title) continue;

    const rawPubDate = extractTag(block, "pubDate");
    const timestamp = Date.parse(rawPubDate);
    if (Number.isNaN(timestamp)) continue;

    const rawDesc = extractTag(block, "description");
    const excerpt = truncateExcerpt(stripTagsAndCollapse(rawDesc), EXCERPT_MAX_CHARS);

    items.push({
      author: feedMeta.name,
      site: feedMeta.site,
      title,
      link: rawLink.trim(),
      timestamp,
      dateLabel: formatPostDate(timestamp),
      excerpt,
    });
  }

  items.sort((a, b) => b.timestamp - a.timestamp);
  return items.slice(0, MAX_PER_FEED);
}

async function fetchSingleFeed(feedMeta) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(feedMeta.url, {
      method: "GET",
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.1",
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error("HTTP " + res.status + " for " + feedMeta.url);
    }
    const xml = await res.text();
    return parseRssItems(xml, feedMeta);
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchAllFeeds(feeds = FEEDS) {
  const settled = await Promise.allSettled(feeds.map((feed) => fetchSingleFeed(feed)));
  const merged = [];
  for (const result of settled) {
    if (result.status === "fulfilled" && Array.isArray(result.value)) {
      merged.push(...result.value);
    }
  }
  merged.sort((a, b) => b.timestamp - a.timestamp);
  return merged;
}

export function renderFeedHtml(items, now = new Date()) {
  if (!Array.isArray(items) || items.length === 0) return "";
  const cards = items.map((item) => {
    const author = escapeHtml(item.author);
    const dateLabel = escapeHtml(item.dateLabel);
    const link = escapeHtml(item.link);
    const title = escapeHtml(item.title);
    const excerptHtml = item.excerpt
      ? '<p class="feed-excerpt">' + escapeHtml(item.excerpt) + "</p>"
      : "";

    return (
      '<article class="feed-card">' +
      '<p class="feed-card-meta"><span class="feed-author">' + author + '</span><span class="feed-date">' + dateLabel + "</span></p>" +
      '<h3 class="feed-title"><a href="' + link + '" target="_blank" rel="noopener noreferrer">' + title + "</a></h3>" +
      excerptHtml +
      "</article>"
    );
  });

  const updated = escapeHtml(formatUtcTimestamp(now));
  cards.push('<p class="feed-updated">Updated ' + updated + "</p>");
  return cards.join("");
}

async function getCachedFeedSnippet(ctx) {
  const cache = caches.default;
  const cacheKey = new Request(CACHE_KEY_URL, { method: "GET" });

  try {
    const cached = await cache.match(cacheKey);
    if (cached) {
      const html = await cached.text();
      if (html) return html;
    }
  } catch {
    // Fall through to live fetch if cache read fails
  }

  const items = await fetchAllFeeds(FEEDS);
  if (items.length === 0) return "";

  const snippet = renderFeedHtml(items, new Date());
  if (snippet) {
    const cacheResponse = new Response(snippet, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=" + CACHE_TTL_SECONDS,
      },
    });
    ctx.waitUntil(cache.put(cacheKey, cacheResponse));
  }
  return snippet;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const isTargetPath = url.pathname === "/trial-by-jury" || url.pathname === "/trial-by-jury/";

    if (!isTargetPath || (request.method !== "GET" && request.method !== "HEAD")) {
      return fetch(request);
    }

    const originRes = await fetch(request);

    if (request.method === "HEAD") {
      return originRes;
    }

    const contentType = (originRes.headers.get("content-type") || "").toLowerCase();
    if (originRes.status !== 200 || !contentType.includes("text/html")) {
      return originRes;
    }

    try {
      const snippet = await getCachedFeedSnippet(ctx);
      if (!snippet) {
        return originRes;
      }

      return new HTMLRewriter()
        .on("#substack-feed-slots", {
          element(el) {
            el.setInnerContent(snippet, { html: true });
          },
        })
        .transform(originRes);
    } catch {
      // Preserve graceful static fallback on any unexpected error
      return originRes;
    }
  },
};

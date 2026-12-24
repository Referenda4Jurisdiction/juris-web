import { EmailMessage } from "cloudflare:email";

const DEST_EMAIL = "JS113198035GB@protonmail.com";
const DEST_EMAIL_LOWER = "js113198035gb@protonmail.com";
const FROM_EMAIL = "proposals@juris.earth";
const GENERAL_FROM_EMAIL = "general.contact@juris.earth";
const STYLESHEET_HREF = "/_astro/_slug_.CFM1UOGq.css";

const SECURITY_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store",
  "Content-Security-Policy":
    "default-src 'none'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; upgrade-insecure-requests;",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "accelerometer=(), autoplay=(), camera=(), cross-origin-isolated=(), display-capture=(), encrypted-media=(), fullscreen=(), geolocation=(), gyroscope=(), keyboard-map=(), magnetometer=(), microphone=(), midi=(), payment=(), picture-in-picture=(), publickey-credentials-get=(), screen-wake-lock=(), sync-xhr=(), usb=(), web-share=(), xr-spatial-tracking=(), interest-cohort=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripHeaderBreaks(str) {
  return String(str).replace(/[\r\n]+/g, " ").trim();
}

function encodeHeaderValue(str) {
  const clean = stripHeaderBreaks(str);
  if (/^[\x20-\x7E]*$/.test(clean)) return clean;
  const bytes = new TextEncoder().encode(clean);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return "=?UTF-8?B?" + btoa(bin) + "?=";
}

function renderPage({ title, eyebrow, heading, lead, bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} · JURIS</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <meta name="theme-color" content="#0A2240">
  <link rel="stylesheet" href="${STYLESHEET_HREF}">
</head>
<body>
  <a class="skip-link" href="#content">Skip to content</a>
  <header class="site-header">
    <div class="masthead">
      <a class="wordmark" href="/" aria-label="JURIS Internatural — home">
        <img class="emblem emblem-lg" src="/assets/juris-emblem.svg" width="104" height="104" alt="" decoding="async">
        <span class="wordmark-name">JURIS</span>
        <span class="wordmark-full">Jurors' United Referenda of Indigenous Sovereigns</span>
      </a>
    </div>
    <nav class="primary-nav" aria-label="Primary">
      <ul class="nav-list">
        <li><a href="/">Home</a></li>
        <li><a href="/trial-by-jury/">Trial by Jury</a></li>
        <li><a href="/right-to-self-determination/">Self-Determination</a></li>
        <li><a href="/courts-of-conscience/">Courts of Conscience</a></li>
        <li><a href="/juris-regions/">JURIS Regions</a></li>
        <li><a href="/legal/">Charters &amp; Law</a></li>
        <li><a href="/about/">About</a></li>
        <li><a href="/contact/" aria-current="page">Contact</a></li>
      </ul>
    </nav>
  </header>
  <main id="content">
    <header class="page-head">
      <div class="wrap">
        <p class="eyebrow">${escapeHtml(eyebrow)}</p>
        <h1>${escapeHtml(heading)}</h1>
        <p class="lead">${lead}</p>
      </div>
    </header>
    <div class="wrap page-body">
      <section class="section">
        ${bodyHtml}
      </section>
    </div>
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <p class="footer-trust">JURIS is an Internatural Trust held for the benefit of all living souls on the earth. Nobody can own it.</p>
      <p class="fineprint">
        A lawful catalyst for Referenda for Jurisdiction of Natural Law for Indigenous People, conducted by Authentic
        Trial by Jury in Natural Law and Common Law Courts of Conscience — never a government, never a party, and
        never a central authority.
      </p>
    </div>
  </footer>
</body>
</html>`;
}

function confirmationResponse(region, people) {
  const safeRegion = region ? escapeHtml(region) : "your proposed region";
  const safePeople = people ? escapeHtml(people) : "";
  const lead = safePeople
    ? `Your proposal for <strong>${safeRegion}</strong> (${safePeople}) has been recorded for review by JURIS Internatural.`
    : `Your proposal for <strong>${safeRegion}</strong> has been recorded for review by JURIS Internatural.`;

  const bodyHtml = `
    <div class="panel">
      <h2>What Happens Next</h2>
      <p>
        Stewards of JURIS Internatural will review the historical record, customary law, and local contact details
        you provided, and correspond directly with the people seeking to establish this JURIS Region Chapter.
      </p>
      <p>
        Every chapter stands equal and independent under Natural Law, adjudicated by
        <strong>Authentic Trial by Jury</strong> in Courts of Conscience, at zero fee.
      </p>
      <p>
        <a class="btn btn-navy" href="/juris-regions/">Explore JURIS Region Chapters</a>
        <a class="btn" href="/">Return to JURIS Home</a>
      </p>
    </div>`;

  return new Response(
    renderPage({
      title: "Proposal Received",
      eyebrow: "JURIS Internatural · Chapter Proposal",
      heading: "Region Proposal Received",
      lead,
      bodyHtml,
    }),
    { status: 200, headers: SECURITY_HEADERS }
  );
}

function errorResponse(missingFields) {
  const listHtml = missingFields.map((f) => `<li>${escapeHtml(f)}</li>`).join("");
  const bodyHtml = `
    <div class="panel">
      <h2>Required Information Missing</h2>
      <p>Please return to the proposal form and complete the following required fields:</p>
      <ul>${listHtml}</ul>
      <p><a class="btn btn-navy" href="/contact/">Return to Proposal Form</a></p>
    </div>`;

  return new Response(
    renderPage({
      title: "Incomplete Proposal",
      eyebrow: "JURIS Internatural · Chapter Proposal",
      heading: "Please Complete All Required Fields",
      lead: "Your submission could not be recorded because one or more required fields were blank or invalid.",
      bodyHtml,
    }),
    { status: 400, headers: SECURITY_HEADERS }
  );
}


function generalConfirmationResponse(name, subject) {
  const safeName = name ? escapeHtml(name) : "";
  const safeSubject = subject ? escapeHtml(subject) : "";
  const lead = safeSubject
    ? `Thank you${safeName ? ", " + safeName : ""}. Your message, <strong>&ldquo;${safeSubject}&rdquo;</strong>, has been received by JURIS Internatural.`
    : "Thank you. Your message has been received by JURIS Internatural.";

  const bodyHtml = `
    <div class="panel">
      <h2>What Happens Next</h2>
      <p>
        Stewards of JURIS Internatural will read your message and reply to the email address you provided.
      </p>
      <p>
        <a class="btn btn-navy" href="/contact/#general-contact">Return to Contact</a>
        <a class="btn" href="/">Return to JURIS Home</a>
      </p>
    </div>`;

  return new Response(
    renderPage({
      title: "Message Received",
      eyebrow: "JURIS Internatural · General Contact",
      heading: "Message Received",
      lead,
      bodyHtml,
    }),
    { status: 200, headers: SECURITY_HEADERS }
  );
}

function generalErrorResponse(missingFields) {
  const listHtml = missingFields.map((f) => `<li>${escapeHtml(f)}</li>`).join("");
  const bodyHtml = `
    <div class="panel">
      <h2>Required Information Missing</h2>
      <p>Please return to the general contact form and complete the following required fields:</p>
      <ul>${listHtml}</ul>
      <p><a class="btn btn-navy" href="/contact/#general-contact">Return to General Contact Form</a></p>
    </div>`;

  return new Response(
    renderPage({
      title: "Incomplete Message",
      eyebrow: "JURIS Internatural · General Contact",
      heading: "Please Complete All Required Fields",
      lead: "Your message could not be recorded because one or more required fields were blank or invalid.",
      bodyHtml,
    }),
    { status: 400, headers: SECURITY_HEADERS }
  );
}

async function handleGeneralContact(request, env) {
  let formData;
  try {
    formData = await request.formData();
  } catch {
    return generalErrorResponse(["Valid form submission"]);
  }

  const getField = (name, maxLen) => {
    const val = formData.get(name);
    return typeof val === "string" ? val.trim().slice(0, maxLen) : "";
  };

  // Honeypot check: silently drop without storing or emailing
  const honeypot = getField("website", 500);
  if (honeypot.length > 0) {
    return generalConfirmationResponse("", "");
  }

  const name = getField("name", 200);
  const email = getField("email", 254);
  const subject = getField("subject", 200);
  const message = getField("message", 10000);

  const missing = [];
  if (!name) missing.push("Name");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) missing.push("Valid Email Address");
  if (!subject) missing.push("Subject");
  if (!message) missing.push("Message");

  if (missing.length > 0) {
    return generalErrorResponse(missing);
  }

  const nowIso = new Date().toISOString();
  const rand = crypto.randomUUID().slice(0, 8);
  const kvKey = `contact:${nowIso}:${rand}`;

  const record = {
    id: kvKey,
    type: "general_contact",
    submittedAt: nowIso,
    name,
    email,
    subject,
    message,
    emailed: false,
    emailError: null,
  };

  // 1. Durably store in KV first so no submission is ever lost
  await env.JURIS_PROPOSALS.put(kvKey, JSON.stringify(record));

  // 2. Build RFC 5322 plain-text MIME email and send via the same Cloudflare Email Routing binding
  const subjectLine = encodeHeaderValue(`[JURIS General Contact] ${subject}`);
  const safeReplyTo = stripHeaderBreaks(email);
  const messageId = `<${crypto.randomUUID()}@juris.earth>`;
  const bodyText = [
    "JURIS Internatural — New General Contact Message",
    "================================================",
    "",
    `Submission ID: ${kvKey}`,
    `Submitted At:  ${nowIso}`,
    "",
    `Name:          ${name}`,
    `Email:         ${email}`,
    `Subject:       ${subject}`,
    "",
    "Message:",
    "--------",
    message,
    "",
    "---",
    "Recorded automatically in Cloudflare KV (JURIS_PROPOSALS) by juris-propose-region Worker.",
  ].join("\r\n");

  const rawMime = [
    `From: "JURIS General Contact" <${GENERAL_FROM_EMAIL}>`,
    `To: ${DEST_EMAIL}`,
    `Reply-To: ${safeReplyTo}`,
    `Subject: ${subjectLine}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: ${messageId}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    bodyText,
  ].join("\r\n");

  try {
    const msg = new EmailMessage(GENERAL_FROM_EMAIL, DEST_EMAIL_LOWER, rawMime);
    await env.PROPOSAL_EMAIL.send(msg);
    record.emailed = true;
  } catch (err) {
    record.emailed = false;
    record.emailError = err instanceof Error ? err.message : String(err);
  }

  // Update KV record with email delivery status
  await env.JURIS_PROPOSALS.put(kvKey, JSON.stringify(record));

  return generalConfirmationResponse(name, subject);
}

export default {
  async fetch(request, env) {
    const pathname = new URL(request.url).pathname.replace(/\/+$/, "") || "/";
    const isGeneralContact = pathname === "/api/contact";

    if (request.method === "GET" || request.method === "HEAD") {
      return new Response(null, {
        status: 303,
        headers: {
          Location: isGeneralContact ? "/contact/#general-contact" : "/contact/",
          "Cache-Control": "no-store",
        },
      });
    }

    if (request.method !== "POST") {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: {
          Allow: "GET, POST",
          "Content-Type": "text/plain; charset=utf-8",
        },
      });
    }

    if (isGeneralContact) {
      return handleGeneralContact(request, env);
    }

    let formData;
    try {
      formData = await request.formData();
    } catch {
      return errorResponse(["Valid form submission"]);
    }

    const getField = (name, maxLen) => {
      const val = formData.get(name);
      return typeof val === "string" ? val.trim().slice(0, maxLen) : "";
    };

    // Honeypot check: silently drop without storing or emailing
    const honeypot = getField("website", 500);
    if (honeypot.length > 0) {
      return confirmationResponse("", "");
    }

    const full_name = getField("full_name", 200);
    const email = getField("email", 254);
    const region = getField("region", 250);
    const people = getField("people", 250);
    const charter = getField("charter", 5000);
    const summary = getField("summary", 10000);

    const missing = [];
    if (!full_name) missing.push("Full Name");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) missing.push("Valid Email Address");
    if (!region) missing.push("Proposed Natural Region / Territory");
    if (!people) missing.push("Indigenous Tribe, Clan, or People");
    if (!summary) missing.push("Summary of the Proposed Authentic Trial by Jury Referendum");

    if (missing.length > 0) {
      return errorResponse(missing);
    }

    const nowIso = new Date().toISOString();
    const rand = crypto.randomUUID().slice(0, 8);
    const kvKey = `proposal:${nowIso}:${rand}`;

    const record = {
      id: kvKey,
      submittedAt: nowIso,
      full_name,
      email,
      region,
      people,
      charter,
      summary,
      emailed: false,
      emailError: null,
    };

    // 1. Durably store in KV first so no submission is ever lost
    await env.JURIS_PROPOSALS.put(kvKey, JSON.stringify(record));

    // 2. Build RFC 5322 plain-text MIME email and send via Cloudflare Email Routing binding
    const subjectLine = encodeHeaderValue(`[JURIS Region Proposal] ${region} — ${people}`);
    const safeReplyTo = stripHeaderBreaks(email);
    const messageId = `<${crypto.randomUUID()}@juris.earth>`;
    const bodyText = [
      "JURIS Internatural — New JURIS Region Proposal",
      "==============================================",
      "",
      `Submission ID: ${kvKey}`,
      `Submitted At:  ${nowIso}`,
      "",
      `Full Name:     ${full_name}`,
      `Email:         ${email}`,
      `Region:        ${region}`,
      `People/Tribe:  ${people}`,
      "",
      "Founding Charter, Customary Law, or Historical Record:",
      "------------------------------------------------------",
      charter || "(Not provided)",
      "",
      "Summary of Proposed Authentic Trial by Jury Referendum:",
      "-------------------------------------------------------",
      summary,
      "",
      "---",
      "Recorded automatically in Cloudflare KV (JURIS_PROPOSALS) by juris-propose-region Worker.",
    ].join("\r\n");

    const rawMime = [
      `From: "JURIS Region Proposals" <${FROM_EMAIL}>`,
      `To: ${DEST_EMAIL}`,
      `Reply-To: ${safeReplyTo}`,
      `Subject: ${subjectLine}`,
      `Date: ${new Date().toUTCString()}`,
      `Message-ID: ${messageId}`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=utf-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      bodyText,
    ].join("\r\n");

    try {
      const msg = new EmailMessage(FROM_EMAIL, DEST_EMAIL_LOWER, rawMime);
      await env.PROPOSAL_EMAIL.send(msg);
      record.emailed = true;
    } catch (err) {
      record.emailed = false;
      record.emailError = err instanceof Error ? err.message : String(err);
    }

    // Update KV record with email delivery status
    await env.JURIS_PROPOSALS.put(kvKey, JSON.stringify(record));

    return confirmationResponse(region, people);
  },
};

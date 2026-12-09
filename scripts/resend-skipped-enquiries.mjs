#!/usr/bin/env node
/**
 * Dry-run by default: lists every `contact_messages` row whose automatic email
 * was `skipped` or `failed`, and only sends + marks `sent` when `--send` is
 * passed explicitly alongside SUPABASE_SERVICE_ROLE_KEY and RESEND_API_KEY.
 *
 * Usage:
 *   SUPABASE_SERVICE_ROLE_KEY=... node scripts/resend-skipped-enquiries.mjs
 *   SUPABASE_SERVICE_ROLE_KEY=... RESEND_API_KEY=... node scripts/resend-skipped-enquiries.mjs --send
 *   SUPABASE_SERVICE_ROLE_KEY=... RESEND_API_KEY=... node scripts/resend-skipped-enquiries.mjs --email thabiso@example.com --send
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadEnvFile() {
  try {
    return Object.fromEntries(
      readFileSync(path.join(ROOT, ".env"), "utf8")
        .split("\n")
        .map((line) => line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/))
        .filter(Boolean)
        .map((m) => [m[1], m[2].trim()]),
    );
  } catch {
    return {};
  }
}

const fileEnv = loadEnvFile();
const SUPABASE_URL = process.env.SUPABASE_URL || fileEnv.VITE_SUPABASE_URL || "";
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const EMAIL_FROM = process.env.PURCHASE_EMAIL_FROM || "GrowthCred <info@growthcred.co.za>";
const NOTIFY_TO = process.env.CONTACT_NOTIFY_EMAIL || "info@growthcred.co.za";
const SITE_URL = process.env.SITE_URL || "https://growthcred.co.za";
const WHATSAPP_DISPLAY = "+27 66 283 0289";

function parseArgs(argv) {
  let send = false;
  let emailFilter = "";
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--send") send = true;
    else if (argv[i] === "--email" && argv[i + 1]) emailFilter = argv[++i].trim().toLowerCase();
  }
  return { send, emailFilter };
}

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
}

function firstName(name) {
  return String(name || "").trim().split(/\s+/)[0] || "there";
}

function cardShell(bodyHtml, footerNote) {
  return `<!doctype html><html><body style="margin:0;padding:0;background:#f6f4ef;font-family:Georgia,serif;color:#14161f;">
  <div style="max-width:560px;margin:0 auto;padding:32px 20px;">
    <p style="margin:0;font-size:20px;font-weight:700;color:#14161f;">Growth<span style="color:#c9a24b;">Cred</span><span style="color:#c9a24b;">.</span></p>
    <div style="margin-top:24px;background:#ffffff;border-top:4px solid #c9a24b;border-radius:12px;padding:28px;">
      ${bodyHtml}
    </div>
    <p style="margin:16px 0 0;font-family:monospace;font-size:11px;color:#8a8d98;">${footerNote}</p>
  </div>
</body></html>`;
}

function buildEmailForRow(row) {
  const name = row.name || "there";
  const rawFirst = firstName(name);
  const first = escapeHtml(rawFirst);
  const source = row.source || "contact_page";
  const message = row.message || "";
  const receivedAt = new Date(row.created_at).toLocaleString("en-ZA", { timeZone: "Africa/Johannesburg" });

  if (source === "ai_guide") {
    const link = `${SITE_URL}/ai-implementation-guide`;
    return {
      template: "ai_guide",
      subject: `Your AI Implementation Guide, ${rawFirst}`,
      text: [
        `Hi ${rawFirst},`,
        "",
        "Here is the AI Implementation Guide you asked for: seven steps to put AI to work in your business without changing the way you work or the platforms you work in.",
        "",
        `Read it here: ${link}`,
        "",
        "Start with step two this week: list every document and message that leaves the business more than once. That list is where the hours are.",
        "",
        `Want to talk it through with a specialist? Reply to this email or WhatsApp us on ${WHATSAPP_DISPLAY}.`,
        "",
        "GrowthCred — we take it all off your plate",
        SITE_URL,
      ].join("\n"),
      html: cardShell(
        `<p style="margin:0;">Hi ${first},</p>
      <p style="margin:16px 0 0;">Here is the <strong>AI Implementation Guide</strong> you asked for: seven steps to put AI to work in your business without changing the way you work or the platforms you work in.</p>
      <p style="margin:24px 0 0;"><a href="${link}" style="display:inline-block;background:#c9a24b;color:#14161f;text-decoration:none;font-family:Arial,sans-serif;font-weight:700;padding:12px 22px;border-radius:999px;">Read the guide</a></p>
      <p style="margin:24px 0 0;">Start with step two this week: list every document and message that leaves the business more than once. That list is where the hours are.</p>
      <p style="margin:16px 0 0;">Want to talk it through with a specialist? Reply to this email or WhatsApp us on <a href="https://wa.me/27662830289" style="color:#c9a24b;">${WHATSAPP_DISPLAY}</a>.</p>
      <p style="margin:24px 0 0;color:#4a4d59;">GrowthCred &mdash; we take it all off your plate</p>`,
        `You are receiving this because you asked for the guide on ${SITE_URL}. Reply "unsubscribe" and we will not email you again.`,
      ),
    };
  }

  if (source === "toolkit_unlock") {
    const link = `${SITE_URL}/toolkit`;
    return {
      template: "toolkit_unlock",
      subject: `Your GrowthCred Toolkit link, ${rawFirst}`,
      text: [
        `Hi ${rawFirst},`,
        "",
        "Here is your direct link to the GrowthCred AI Toolkit (templates, prompts, and checklists you unlocked on the site).",
        "",
        `Open the toolkit: ${link}`,
        "",
        `Need help putting one of those workflows into your own business? Reply to this email or WhatsApp us on ${WHATSAPP_DISPLAY}.`,
        "",
        "GrowthCred — we take it all off your plate",
        SITE_URL,
      ].join("\n"),
      html: cardShell(
        `<p style="margin:0;">Hi ${first},</p>
      <p style="margin:16px 0 0;">Here is your direct link to the <strong>GrowthCred AI Toolkit</strong> you unlocked.</p>
      <p style="margin:24px 0 0;"><a href="${link}" style="display:inline-block;background:#c9a24b;color:#14161f;text-decoration:none;font-family:Arial,sans-serif;font-weight:700;padding:12px 22px;border-radius:999px;">Open the toolkit</a></p>
      <p style="margin:24px 0 0;">Need help putting one of those workflows into your own business? Reply to this email or WhatsApp us on <a href="https://wa.me/27662830289" style="color:#c9a24b;">${WHATSAPP_DISPLAY}</a>.</p>
      <p style="margin:24px 0 0;color:#4a4d59;">GrowthCred &mdash; we take it all off your plate</p>`,
        `You are receiving this because you unlocked the toolkit on ${SITE_URL}.`,
      ),
    };
  }

  if (source === "webinar_registration") {
    const link = `${SITE_URL}/webinar`;
    return {
      template: "webinar_registration",
      subject: `Your live AI class seat is saved, ${rawFirst}`,
      text: [
        `Hi ${rawFirst},`,
        "",
        "Your seat at the GrowthCred live AI class is saved.",
        "",
        message,
        "",
        "Block the hour in your diary now. We send the joining link before we start and a WhatsApp reminder an hour before.",
        "",
        `Class details: ${link}`,
        `Questions before we start? Reply here or WhatsApp us on ${WHATSAPP_DISPLAY}.`,
        "",
        "GrowthCred — we take it all off your plate",
        SITE_URL,
      ].join("\n"),
      html: cardShell(
        `<p style="margin:0;">Hi ${first},</p>
      <p style="margin:16px 0 0;">Your seat at the <strong>GrowthCred live AI class</strong> is saved.</p>
      <p style="margin:12px 0 0;border-left:3px solid #c9a24b;padding-left:12px;color:#4a4d59;white-space:pre-wrap;">${escapeHtml(message)}</p>
      <p style="margin:16px 0 0;">Block the hour in your diary now. We will send the joining link before we start and a WhatsApp reminder an hour ahead.</p>
      <p style="margin:24px 0 0;"><a href="${link}" style="display:inline-block;background:#c9a24b;color:#14161f;text-decoration:none;font-family:Arial,sans-serif;font-weight:700;padding:12px 22px;border-radius:999px;">View webinar details</a></p>
      <p style="margin:24px 0 0;">Questions before we start? Reply here or WhatsApp us on <a href="https://wa.me/27662830289" style="color:#c9a24b;">${WHATSAPP_DISPLAY}</a>.</p>
      <p style="margin:24px 0 0;color:#4a4d59;">GrowthCred &mdash; we take it all off your plate</p>`,
        `You are receiving this because you saved a seat via ${SITE_URL}.`,
      ),
    };
  }

  if (source === "free_class") {
    const classLink = `${SITE_URL}/class`;
    const workshopLink = `${SITE_URL}/workshop`;
    return {
      template: "free_class",
      subject: `Your free GrowthCred AI class, ${rawFirst}`,
      text: [
        `Hi ${rawFirst},`,
        "",
        "Here is the direct link to your free GrowthCred AI class so you can watch or revisit it anytime:",
        classLink,
        "",
        "When you are ready to build your own workflows live with us, see the one-day owner workshop here:",
        workshopLink,
        "",
        `Questions? Reply to this email or WhatsApp us on ${WHATSAPP_DISPLAY}.`,
        "",
        "GrowthCred — we take it all off your plate",
        SITE_URL,
      ].join("\n"),
      html: cardShell(
        `<p style="margin:0;">Hi ${first},</p>
      <p style="margin:16px 0 0;">Here is the direct link to your free <strong>GrowthCred AI class</strong> so you can watch or revisit it anytime.</p>
      <p style="margin:24px 0 0;"><a href="${classLink}" style="display:inline-block;background:#c9a24b;color:#14161f;text-decoration:none;font-family:Arial,sans-serif;font-weight:700;padding:12px 22px;border-radius:999px;">Watch the free class</a></p>
      <p style="margin:24px 0 0;">When you are ready to build your own workflows live with us, take a look at the <a href="${workshopLink}" style="color:#c9a24b;">one-day owner workshop</a>.</p>
      <p style="margin:16px 0 0;">Questions? Reply to this email or WhatsApp us on <a href="https://wa.me/27662830289" style="color:#c9a24b;">${WHATSAPP_DISPLAY}</a>.</p>
      <p style="margin:24px 0 0;color:#4a4d59;">GrowthCred &mdash; we take it all off your plate</p>`,
        `You are receiving this because you requested the free class on ${SITE_URL}.`,
      ),
    };
  }

  const subject =
    source === "corporate_enquiry"
      ? `We got your corporate training request, ${rawFirst}`
      : source === "call_application"
        ? `We got your application, ${rawFirst} — we'll talk today`
        : source === "margin_check"
          ? `We got your margin check request, ${rawFirst}`
          : source === "build_request"
            ? `We got your custom system request, ${rawFirst}`
            : source === "magnet_signup"
              ? `We saved your GrowthCred resource request, ${rawFirst}`
              : `We got your message, ${rawFirst} — here's what happens next`;

  const leadLine =
    source === "corporate_enquiry"
      ? `Thanks for sending your corporate AI training enquiry on ${receivedAt}. A real person will reply within one business day to arrange a short scoping call.`
      : source === "call_application"
        ? `Thanks for applying to GrowthCred on ${receivedAt}. We'll reach out today (or the next working morning if it's after hours) on the number you left.`
        : source === "margin_check"
          ? `Thanks for requesting a margin check on ${receivedAt}. A real person will review your note and reply within one business day.`
          : source === "build_request"
            ? `Thanks for sending your custom AI system request on ${receivedAt}. Phila will review your business details and reach out within one business day to scope your audit call.`
            : source === "magnet_signup"
              ? `Thanks for requesting this GrowthCred resource on ${receivedAt}. We saved your details and can help you apply it to your business anytime.`
              : `Thanks for reaching out to GrowthCred. Your message came through on ${receivedAt} and a real person will reply to you within one business day (Monday to Friday).`;

  return {
    template: `ack:${source}`,
    subject,
    text: [
      `Hi ${rawFirst},`,
      "",
      leadLine,
      "",
      "You wrote:",
      `"${message}"`,
      "",
      `Anything urgent in the meantime? WhatsApp us on ${WHATSAPP_DISPLAY}.`,
      "",
      "Talk soon,",
      "Phila Ngwenya",
      "GrowthCred — we take it all off your plate",
      SITE_URL,
    ].join("\n"),
    html: cardShell(
      `<p style="margin:0;">Hi ${first},</p>
      <p style="margin:16px 0 0;">${escapeHtml(leadLine)}</p>
      <p style="margin:16px 0 0;">You wrote:</p>
      <p style="margin:8px 0 0;border-left:3px solid #c9a24b;padding-left:12px;color:#4a4d59;white-space:pre-wrap;">&ldquo;${escapeHtml(message)}&rdquo;</p>
      <p style="margin:16px 0 0;">Anything urgent in the meantime? WhatsApp us on <a href="https://wa.me/27662830289" style="color:#c9a24b;">${WHATSAPP_DISPLAY}</a>.</p>
      <p style="margin:24px 0 0;">Talk soon,<br/>Phila Ngwenya<br/><span style="color:#4a4d59;">GrowthCred &mdash; we take it all off your plate</span></p>`,
      `You are receiving this because you sent a message via ${SITE_URL}. One reply, no list.`,
    ),
  };
}

async function fetchSkippedRows(emailFilter) {
  const url = new URL(`${SUPABASE_URL}/rest/v1/contact_messages`);
  url.searchParams.set("select", "id,created_at,name,email,source,message,reply_status,reply_error");
  url.searchParams.set("reply_status", "in.(skipped,failed)");
  url.searchParams.set("order", "created_at.asc");
  url.searchParams.set("limit", "200");
  if (emailFilter) url.searchParams.set("email", `ilike.${emailFilter}`);

  const res = await fetch(url, {
    headers: {
      apikey: SERVICE_KEY,
      Authorization: `Bearer ${SERVICE_KEY}`,
    },
  });
  if (!res.ok) throw new Error(`Supabase query failed (${res.status}): ${await res.text()}`);
  return res.json();
}

async function sendViaResend(to, email) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(15_000),
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: EMAIL_FROM,
      reply_to: NOTIFY_TO,
      to: [to],
      subject: email.subject,
      html: email.html,
      text: email.text,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  const body = await res.json();
  return body.id;
}

async function markSent(id, providerId) {
  const url = `${SUPABASE_URL}/rest/v1/contact_messages?id=eq.${encodeURIComponent(id)}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      apikey: SERVICE_KEY,
      Authorization: `Bearer ${SERVICE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      reply_status: "sent",
      reply_provider_id: providerId,
      reply_error: null,
    }),
  });
  if (!res.ok) throw new Error(`Supabase update failed (${res.status}): ${await res.text()}`);
}

async function main() {
  const { send, emailFilter } = parseArgs(process.argv.slice(2));
  if (!SUPABASE_URL) throw new Error("Missing SUPABASE_URL (or VITE_SUPABASE_URL in .env)");
  if (!SERVICE_KEY) throw new Error("SUPABASE_SERVICE_ROLE_KEY is required");
  if (send && !RESEND_API_KEY) throw new Error("RESEND_API_KEY is required when --send is passed");

  const rows = await fetchSkippedRows(emailFilter);
  if (!rows.length) {
    console.log("No skipped or failed contact_messages found.");
    return;
  }

  console.log(`${send ? "SENDING" : "DRY RUN"} — ${rows.length} missed enquiry email(s):`);
  for (const row of rows) {
    const email = buildEmailForRow(row);
    console.log(`- [${row.reply_status}] ${row.created_at} | ${row.name} <${row.email}> | source=${row.source} | template=${email.template} | subject="${email.subject}"`);
    if (send) {
      const providerId = await sendViaResend(row.email, email);
      await markSent(row.id, providerId);
      console.log(`  -> sent (${providerId})`);
    }
  }
  if (!send) console.log("\nDry run complete. Re-run with --send once RESEND_API_KEY is active.");
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});

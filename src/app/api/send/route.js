import { Resend } from "resend";
import { FORM_SCHEMAS, FORM_TYPES, validateForm } from "@/lib/forms";

// All submissions land in this inbox.
const TO_EMAIL = "info@fluxcreativetech.com";

// The sender must be an address on a domain verified in the Resend account.
// Set RESEND_FROM_EMAIL (e.g. "Flux Campus <noreply@fluxcreativetech.com>")
// once fluxcreativetech.com is verified in Resend. Until then this falls back
// to Resend's shared test sender, which Resend only delivers to the email
// address that owns the Resend account.
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "Flux Campus <onboarding@resend.dev>";

const MAX_BODY_BYTES = 20_000;

// Basic per-IP rate limit: 5 submissions per 10 minutes. This lives in the
// memory of one serverless instance, so it slows abuse rather than stopping a
// determined attacker. Use Vercel Firewall rate limiting for a hard limit.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (!times.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(key);
  }
  return false;
}

function clientIp(request) {
  const fwd = request.headers.get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0] : request.headers.get("x-real-ip") || "unknown").trim();
}

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Subjects are single-line headers: strip control characters and newlines.
const oneLine = (value) => String(value).replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, 150);

const json = (body, status) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

function submittedAt() {
  const date = new Date();
  const lagos = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    dateStyle: "full",
    timeStyle: "short"
  }).format(date);
  return { lagos: `${lagos} (WAT)`, iso: date.toISOString() };
}

const TITLES = {
  [FORM_TYPES.STUDENT_INQUIRY]: "New student inquiry",
  [FORM_TYPES.INQUIRY]: "New general inquiry",
  [FORM_TYPES.COURSE_ENROLLMENT]: "New session booking",
  [FORM_TYPES.INSTRUCTOR]: "New instructor application"
};

function subjectFor(type, v) {
  switch (type) {
    case FORM_TYPES.STUDENT_INQUIRY:
      return `New Flux Campus Student Inquiry — ${v.course}`;
    case FORM_TYPES.INQUIRY:
      return `New General Inquiry: ${v.Name}`;
    case FORM_TYPES.COURSE_ENROLLMENT:
      return `New Course Session Booking: ${v.Name} — ${v.CourseInterest}`;
    case FORM_TYPES.INSTRUCTOR:
      return `New Instructor Application: ${v.FullName}`;
    default:
      return "New Flux Campus submission";
  }
}

function renderEmail(type, values, when) {
  const schema = FORM_SCHEMAS[type];
  const rows = Object.entries(schema)
    .map(([key, rule]) => {
      const raw = values[key];
      const display = raw ? escapeHtml(raw).replace(/\n/g, "<br>") : '<span style="color:#9a93ad">Not provided</span>';
      return `
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #ece8f7;vertical-align:top;width:34%;font:600 12px/1.5 Arial,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#6b6480">${escapeHtml(rule.label)}</td>
          <td style="padding:14px 0 14px 16px;border-bottom:1px solid #ece8f7;vertical-align:top;font:15px/1.6 Arial,sans-serif;color:#0c0717">${display}</td>
        </tr>`;
    })
    .join("");

  const replyEmail = values.email || values.Email;

  return `<!doctype html>
<html><body style="margin:0;background:#f4f1fc;padding:32px 12px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #e6e0f7">
    <tr><td style="background:#5b2be0;padding:28px 32px">
      <div style="font:700 13px/1 Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#d9cffb">Flux Campus</div>
      <div style="margin-top:10px;font:700 24px/1.25 Arial,sans-serif;color:#ffffff">${escapeHtml(TITLES[type])}</div>
    </td></tr>
    <tr><td style="padding:8px 32px 8px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}
        <tr>
          <td style="padding:14px 0;vertical-align:top;width:34%;font:600 12px/1.5 Arial,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#6b6480">Submitted</td>
          <td style="padding:14px 0 14px 16px;vertical-align:top;font:15px/1.6 Arial,sans-serif;color:#0c0717">${escapeHtml(when.lagos)}<br><span style="color:#9a93ad;font-size:13px">${escapeHtml(when.iso)}</span></td>
        </tr>
      </table>
    </td></tr>
    <tr><td style="padding:20px 32px 28px;background:#faf8ff;border-top:1px solid #ece8f7;font:13px/1.6 Arial,sans-serif;color:#6b6480">
      ${replyEmail ? `Reply to this email to respond directly to <strong style="color:#0c0717">${escapeHtml(replyEmail)}</strong>.` : ""}
      Sent from the form on the Flux Campus website.
    </td></tr>
  </table>
</body></html>`;
}

function renderText(type, values, when) {
  const schema = FORM_SCHEMAS[type];
  const lines = Object.entries(schema).map(([key, rule]) => `${rule.label}: ${values[key] || "Not provided"}`);
  return `${TITLES[type]}\n\n${lines.join("\n\n")}\n\nSubmitted: ${when.lagos} (${when.iso})`;
}

export async function POST(request) {
  if (!(request.headers.get("content-type") || "").includes("application/json")) {
    return json({ error: "Unsupported request." }, 415);
  }

  if (rateLimited(clientIp(request))) {
    return json({ error: "Too many submissions. Please wait a few minutes and try again." }, 429);
  }

  let body;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return json({ error: "Submission is too large." }, 413);
    body = JSON.parse(text);
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "Invalid request." }, 400);
  }

  const { type } = body;
  if (typeof type !== "string" || !FORM_SCHEMAS[type]) {
    return json({ error: "Unknown form." }, 400);
  }

  // Honeypot: real visitors never see or fill the "company" field.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return json({ success: true }, 200);
  }

  const { values, errors } = validateForm(type, body);
  if (Object.keys(errors).length > 0) {
    return json({ error: "Please check the highlighted fields.", fields: errors }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[api/send] RESEND_API_KEY is not configured.");
    return json({ error: "We couldn't send your message right now. Please try again later or reach us on WhatsApp." }, 503);
  }

  const when = submittedAt();
  const replyTo = values.email || values.Email;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo,
      subject: oneLine(subjectFor(type, values)),
      html: renderEmail(type, values, when),
      text: renderText(type, values, when)
    });

    if (error) {
      // Log the provider's reason server-side only; never echo it to the browser.
      console.error("[api/send] Resend rejected the email:", error.name, error.message);
      return json({ error: "We couldn't send your message right now. Please try again later or reach us on WhatsApp." }, 502);
    }

    return json({ success: true }, 200);
  } catch (err) {
    console.error("[api/send] Unexpected error:", err?.message);
    return json({ error: "We couldn't send your message right now. Please try again later or reach us on WhatsApp." }, 500);
  }
}

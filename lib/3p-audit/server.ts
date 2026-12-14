// Server-only helpers for the 3P Self-Audit: Supabase (REST, service role) and Resend (REST).
// No SDKs, so the marketing site stays dependency-free.
import { BOOKING_URL, INSTAGRAM_URL, PDF_PATH, startHint } from "./config";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function supabaseConfigured() {
  return !!SUPABASE_URL && !!SUPABASE_KEY;
}

async function sb(path: string, init: RequestInit & { prefer?: string } = {}) {
  if (!SUPABASE_URL || !SUPABASE_KEY) throw new Error("Supabase is not configured");
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: SUPABASE_KEY,
      // Legacy service_role keys are JWTs and also go in Authorization; new sb_secret_ keys only go in apikey.
      ...(SUPABASE_KEY.startsWith("eyJ") ? { Authorization: `Bearer ${SUPABASE_KEY}` } : {}),
      "Content-Type": "application/json",
      ...(init.prefer ? { Prefer: init.prefer } : {}),
    },
    cache: "no-store",
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Supabase ${res.status}: ${body.slice(0, 300)}`);
  }
  return res;
}

export async function insertLead(row: Record<string, unknown>): Promise<{ id: string }> {
  const res = await sb("audit_leads?select=id", {
    method: "POST",
    body: JSON.stringify(row),
    prefer: "return=representation",
  });
  const [created] = (await res.json()) as { id: string }[];
  return created;
}

/** Update a lead, matched on id AND the token handed to the browser, so ids alone can't be used to edit rows. */
export async function updateLead(id: string, token: string, patch: Record<string, unknown>) {
  const q = `audit_leads?id=eq.${encodeURIComponent(id)}&edit_token=eq.${encodeURIComponent(token)}&select=id,first_name,email,offer_type,email_sent_at`;
  const res = await sb(q, { method: "PATCH", body: JSON.stringify(patch), prefer: "return=representation" });
  const rows = (await res.json()) as {
    id: string;
    first_name: string;
    email: string;
    offer_type: string | null;
    email_sent_at: string | null;
  }[];
  return rows[0] ?? null;
}

export async function insertEvent(row: Record<string, unknown>) {
  await sb("audit_events", { method: "POST", body: JSON.stringify(row), prefer: "return=minimal" });
}

// ── Email ────────────────────────────────────────────────────────────────

const RESEND_KEY = process.env.RESEND_API_KEY;
const SENDER_NAME = "Afzal Jazeel";
// Whatever is set in AUDIT_EMAIL_FROM ("x@y.com" or "Name <x@y.com>"), the sender name shown is always Afzal Jazeel.
const FROM_ADDRESS = (process.env.AUDIT_EMAIL_FROM || "").match(/[^\s<>"]+@[^\s<>"]+/)?.[0] || "afzal@app.lewrage.com";
const FROM = `${SENDER_NAME} <${FROM_ADDRESS}>`;
const REPLY_TO = process.env.AUDIT_EMAIL_REPLY_TO || "afzaljazeel@gmail.com";
const NOTIFY_TO = process.env.AUDIT_NOTIFY_EMAIL;
const SITE_URL = process.env.AUDIT_SITE_URL || "https://3paudit.lewrage.com";
const MAIN_SITE = "https://lewrage.com";

export function emailSender() {
  return FROM;
}

async function resend(payload: Record<string, unknown>) {
  if (!RESEND_KEY) throw new Error("Resend is not configured");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function bookingLink(firstName: string, email: string) {
  const sep = BOOKING_URL.includes("?") ? "&" : "?";
  return `${BOOKING_URL}${sep}name=${encodeURIComponent(firstName)}&email=${encodeURIComponent(email)}`;
}

// Plain, hand-written style: black text on white, one button, small signature with the black W mark.
const SIGNATURE_HTML = `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px;border-top:1px solid #e5e5e5">
<tr>
<td style="padding-top:18px;padding-right:14px;vertical-align:middle"><img src="${SITE_URL}/3p-audit/w-mark.png" width="40" height="32" alt="Lewrage" style="display:block;border:0"></td>
<td style="padding-top:18px;vertical-align:middle;font-family:Inter,Arial,sans-serif;line-height:1.4">
<div style="font-size:15px;font-weight:700;color:#111111">${SENDER_NAME}</div>
<div style="font-size:13px;color:#6b6b6b">Lewrage</div>
<div style="font-size:13px;margin-top:2px"><a href="${MAIN_SITE}" style="color:#111111;text-decoration:underline">lewrage.com</a>${
  INSTAGRAM_URL !== "https://www.instagram.com/"
    ? ` <span style="color:#6b6b6b">·</span> <a href="${INSTAGRAM_URL}" style="color:#111111;text-decoration:underline">Instagram</a>`
    : ""
}</div>
</td>
</tr>
</table>`;

export function deliveryEmail(to: string, firstName: string) {
  const link = `${SITE_URL}${PDF_PATH}`;
  const hint = startHint();
  const book = bookingLink(firstName, to);
  const text = [
    `Hey ${firstName},`,
    ``,
    `Here's your 3P Self-Audit: ${link}`,
    ``,
    `${hint}`,
    ``,
    `Got questions after? Just reply to this email, I read every one.`,
    ``,
    `If you'd rather talk it through, book a free call and I'll tell you which P I'd fix first: ${book}`,
    ``,
    `--`,
    `${SENDER_NAME}`,
    `Lewrage · ${MAIN_SITE}`,
  ].join("\n");
  const html = `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.6;color:#111111;max-width:520px">
<p>Hey ${esc(firstName)},</p>
<p>Here's your 3P Self-Audit: <a href="${link}" style="color:#111111;font-weight:600">Download the 3P Self-Audit (PDF)</a></p>
<p>${esc(hint)}</p>
<p>Got questions after? Just reply to this email, I read every one.</p>
<p>If you'd rather talk it through, book a free call and I'll tell you which P I'd fix first.</p>
<p style="margin:22px 0"><a href="${esc(book)}" style="display:inline-block;background:#111111;color:#ffffff;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:8px">Book a free call</a></p>
<p style="margin:0">Afzal</p>
${SIGNATURE_HTML}
</div>`;
  return { from: FROM, to, reply_to: REPLY_TO, subject: "Your 3P Self-Audit", text, html };
}

export async function sendDeliveryEmail(to: string, firstName: string) {
  await resend(deliveryEmail(to, firstName));
}

export async function sendQualifiedNotification(lead: Record<string, unknown>) {
  if (!NOTIFY_TO) return;
  const lines = Object.entries(lead)
    .filter(([, v]) => v !== null && v !== undefined && v !== "")
    .map(([k, v]) => `${k}: ${String(v)}`);
  await resend({
    from: FROM,
    to: NOTIFY_TO,
    reply_to: typeof lead.email === "string" ? lead.email : undefined,
    subject: `Qualified 3P lead: ${String(lead.first_name ?? "")}`,
    text: lines.join("\n"),
  });
}

// ── Basic abuse protection ───────────────────────────────────────────────
// Per-instance memory only: stops simple bursts. Honeypot + timing checks do the rest.
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
}

export function clientIp(req: Request) {
  return (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
}

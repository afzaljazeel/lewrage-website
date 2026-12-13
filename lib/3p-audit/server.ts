// Server-only helpers for the 3P Self-Audit: Supabase (REST, service role) and Resend (REST).
// No SDKs, so the marketing site stays dependency-free.
import { PDF_PATH, startHint } from "./config";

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
const FROM = process.env.AUDIT_EMAIL_FROM || "Afzal from Lewrage <afzal@lewrage.com>";
const REPLY_TO = process.env.AUDIT_EMAIL_REPLY_TO || "afzal@lewrage.com";
const NOTIFY_TO = process.env.AUDIT_NOTIFY_EMAIL;
const SITE_URL = process.env.AUDIT_SITE_URL || "https://3paudit.lewrage.com";

async function resend(payload: Record<string, unknown>) {
  if (!RESEND_KEY) throw new Error("Resend is not configured");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function sendDeliveryEmail(to: string, firstName: string, weakestP?: string | null) {
  const link = `${SITE_URL}${PDF_PATH}`;
  const hint = startHint(weakestP);
  const text = [
    `Hey ${firstName},`,
    ``,
    `Here's your 3P Self-Audit: ${link}`,
    ``,
    `${hint}`,
    ``,
    `Got questions after? Just reply to this email, I read every one.`,
    ``,
    `Afzal`,
  ].join("\n");
  const html = `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.6;color:#111111;max-width:520px">
<p>Hey ${esc(firstName)},</p>
<p>Here's your 3P Self-Audit: <a href="${link}" style="color:#111111;font-weight:600">Download the 3P Self-Audit (PDF)</a></p>
<p>${esc(hint)}</p>
<p>Got questions after? Just reply to this email, I read every one.</p>
<p>Afzal</p>
</div>`;
  await resend({ from: FROM, to, reply_to: REPLY_TO, subject: "Your 3P Self-Audit", text, html });
}

export async function sendQualifiedNotification(lead: Record<string, unknown>) {
  if (!NOTIFY_TO) return;
  const lines = Object.entries(lead)
    .filter(([, v]) => v !== null && v !== undefined && v !== "")
    .map(([k, v]) => `${k}: ${String(v)}`);
  await resend({
    from: FROM,
    to: NOTIFY_TO,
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

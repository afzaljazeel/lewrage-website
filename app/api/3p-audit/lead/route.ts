import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { EMAIL_RE, OFFER_TYPES, UTM_KEYS, isValidChoice } from "@/lib/3p-audit/config";
import { clientIp, insertLead, rateLimited, supabaseConfigured } from "@/lib/3p-audit/server";

// Step 3 of the form: name, email and offer type are in, so the lead is saved now.
// Later answers are added by /complete.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  // Honeypot: real people never see or fill this field. Pretend it worked.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ id: null, token: null });
  }
  // Too fast to be a person (form opened less than 3 seconds ago).
  const startedAt = Number(body.started_at);
  if (!startedAt || Date.now() - startedAt < 3000) {
    return NextResponse.json({ error: "Please try again." }, { status: 400 });
  }
  if (rateLimited(`lead:${clientIp(req)}`)) {
    return NextResponse.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
  }

  const firstName = String(body.first_name ?? "").trim().slice(0, 60);
  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 200);
  if (!firstName) return NextResponse.json({ error: "Please add your first name." }, { status: 400 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Please check your email address." }, { status: 400 });
  if (!isValidChoice(OFFER_TYPES, body.offer_type)) {
    return NextResponse.json({ error: "Please pick an answer." }, { status: 400 });
  }

  const row: Record<string, unknown> = {
    first_name: firstName,
    email,
    offer_type: body.offer_type,
    newsletter_opt_in: body.newsletter_opt_in === true,
    referrer: typeof body.referrer === "string" ? body.referrer.slice(0, 500) : null,
    visit_id: typeof body.visit_id === "string" ? body.visit_id.slice(0, 64) : null,
    edit_token: randomUUID(),
  };
  for (const k of UTM_KEYS) {
    row[k] = typeof body[k] === "string" ? (body[k] as string).slice(0, 200) : null;
  }

  if (!supabaseConfigured()) {
    console.warn("[3p-audit] Supabase not configured; lead not stored", { email });
    return NextResponse.json({ id: null, token: null, stored: false });
  }
  try {
    const { id } = await insertLead(row);
    return NextResponse.json({ id, token: row.edit_token });
  } catch (err) {
    console.error("[3p-audit] insertLead failed", err);
    // Never block the person from getting the audit because of a database problem.
    return NextResponse.json({ id: null, token: null, stored: false });
  }
}

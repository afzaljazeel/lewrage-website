import { NextResponse } from "next/server";
import { UTM_KEYS } from "@/lib/3p-audit/config";
import { insertEvent, rateLimited, clientIp, supabaseConfigured } from "@/lib/3p-audit/server";

const EVENTS = new Set([
  "page_view",
  "form_open",
  "step_done",
  "lead_saved",
  "completed",
  "pdf_download",
  "booking_click",
  "instagram_click",
]);

// Anonymous funnel events. No cookies, no personal data: a random visit id kept in the tab only.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(await req.text());
  } catch {
    return new NextResponse(null, { status: 204 });
  }
  const event = String(body.event ?? "");
  if (!EVENTS.has(event) || !supabaseConfigured() || rateLimited(`ev:${clientIp(req)}`, 120, 60_000)) {
    return new NextResponse(null, { status: 204 });
  }
  const row: Record<string, unknown> = {
    visit_id: String(body.visit_id ?? "").slice(0, 64) || null,
    event,
    step: Number.isInteger(body.step) ? body.step : null,
  };
  for (const k of UTM_KEYS) row[k] = typeof body[k] === "string" ? (body[k] as string).slice(0, 200) : null;
  try {
    await insertEvent(row);
  } catch (err) {
    console.error("[3p-audit] event failed", err);
  }
  return new NextResponse(null, { status: 204 });
}

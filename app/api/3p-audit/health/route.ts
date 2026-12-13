import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Setup check for the 3P audit: shows which settings are present (never their values),
// and whether Supabase and Resend accept the keys.
export async function GET() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.AUDIT_EMAIL_FROM || "Afzal from Lewrage <afzal@lewrage.com>";

  const checks: Record<string, unknown> = {
    SUPABASE_URL: !!url,
    SUPABASE_SERVICE_ROLE_KEY: !!key,
    RESEND_API_KEY: !!resendKey,
    AUDIT_EMAIL_FROM: from.replace(/<.*@/, "<…@"),
    AUDIT_NOTIFY_EMAIL: !!process.env.AUDIT_NOTIFY_EMAIL,
    NEXT_PUBLIC_INSTAGRAM_URL: !!process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  };

  if (url && key) {
    try {
      const r = await fetch(`${url}/rest/v1/audit_leads?select=id&limit=1`, {
        headers: { apikey: key, ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}) },
        cache: "no-store",
      });
      checks.supabase = r.ok ? "ok" : `error ${r.status}`;
    } catch {
      checks.supabase = "unreachable";
    }
  }

  if (resendKey) {
    try {
      const r = await fetch("https://api.resend.com/domains", {
        headers: { Authorization: `Bearer ${resendKey}` },
        cache: "no-store",
      });
      if (r.ok) {
        const data = (await r.json()) as { data?: { name: string; status: string }[] };
        checks.resend_domains = (data.data || []).map((d) => `${d.name}: ${d.status}`);
      } else {
        // A "sending access" key can't list domains; that's fine, it can still send.
        checks.resend = r.status === 401 ? "key works (sending-only key)" : `error ${r.status}`;
      }
    } catch {
      checks.resend = "unreachable";
    }
  }

  return NextResponse.json(checks, { headers: { "Cache-Control": "no-store" } });
}

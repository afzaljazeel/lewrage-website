import { NextResponse } from "next/server";
import { sendQualifiedNotification, supabaseConfigured, updateLead } from "@/lib/3p-audit/server";

// Thank-you page, qualified leads only: their Instagram handle.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  const id = typeof body.id === "string" ? body.id : "";
  const token = typeof body.token === "string" ? body.token : "";
  const handle = String(body.instagram ?? "")
    .trim()
    .replace(/^@+/, "")
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/[/?#].*$/, "")
    .slice(0, 40);
  if (!/^[A-Za-z0-9._]{1,30}$/.test(handle)) {
    return NextResponse.json({ error: "That doesn't look like an Instagram handle." }, { status: 400 });
  }
  if (!id || !token || !supabaseConfigured()) return NextResponse.json({ ok: true, stored: false });
  try {
    const lead = await updateLead(id, token, { instagram: handle });
    if (lead) {
      sendQualifiedNotification({ first_name: lead.first_name, email: lead.email, instagram: `@${handle}` }).catch(
        () => {},
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[3p-audit] handle failed", err);
    return NextResponse.json({ ok: true, stored: false });
  }
}

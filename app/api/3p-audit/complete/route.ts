import { NextResponse } from "next/server";
import { POSTING_STATUS, REVENUE_BANDS, cleanHandle, isQualified, isValidChoice } from "@/lib/3p-audit/config";
import { sendDeliveryEmail, sendQualifiedNotification, supabaseConfigured, updateLead } from "@/lib/3p-audit/server";

// Last step: save revenue, posting and Instagram handle, mark qualified, send the PDF email (once), ping Afzal if qualified.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  const id = typeof body.id === "string" ? body.id : "";
  const token = typeof body.token === "string" ? body.token : "";
  const revenue = isValidChoice(REVENUE_BANDS, body.revenue_band) ? body.revenue_band : null;
  const posting = isValidChoice(POSTING_STATUS, body.posting_status) ? body.posting_status : null;
  const instagram = typeof body.instagram === "string" ? cleanHandle(body.instagram) || null : null;
  const clientOffer = typeof body.offer_type === "string" ? body.offer_type : null;

  if (!id || !token || !supabaseConfigured()) {
    return NextResponse.json({ qualified: isQualified(clientOffer, revenue), stored: false });
  }
  let qualified = isQualified(clientOffer, revenue);

  try {
    const lead = await updateLead(id, token, {
      revenue_band: revenue,
      posting_status: posting,
      instagram,
      completed_at: new Date().toISOString(),
    });
    if (!lead) return NextResponse.json({ qualified, stored: false });
    // Qualify on the offer type saved at step 3, not on what the browser sends now.
    const offerType = lead.offer_type;
    qualified = isQualified(offerType, revenue);
    await updateLead(id, token, { qualified });

    if (!lead.email_sent_at) {
      try {
        await sendDeliveryEmail(lead.email, lead.first_name);
        await updateLead(id, token, { email_sent_at: new Date().toISOString() });
      } catch (err) {
        console.error("[3p-audit] delivery email failed", err);
      }
      if (qualified) {
        sendQualifiedNotification({
          first_name: lead.first_name,
          email: lead.email,
          offer_type: offerType,
          revenue_band: revenue,
          posting_status: posting,
          instagram: instagram ? `@${instagram}` : null,
        }).catch((err) => console.error("[3p-audit] notify failed", err));
      }
    }
    return NextResponse.json({ qualified, stored: true });
  } catch (err) {
    console.error("[3p-audit] complete failed", err);
    return NextResponse.json({ qualified, stored: false });
  }
}

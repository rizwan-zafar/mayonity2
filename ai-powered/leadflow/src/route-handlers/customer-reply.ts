import { NextResponse } from "next/server";
import { requireVisitorBusiness } from "../sandbox";
import { getLeadForBusiness } from "../lead-service";
import { ingestEnquiry } from "../enquiry-service";
import { clientIp } from "../demo-limits";
import { rateLimit } from "../rate-limit";
import { rememberCustomerLead } from "../visitor";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireVisitorBusiness();
  if (!session) return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });

  const ip = clientIp(req);
  if (!rateLimit(`customer-reply:${ip}`, 12, 60_000)) {
    return NextResponse.json({ error: "Too many replies. Try again shortly." }, { status: 429 });
  }

  const { id } = await ctx.params;
  const lead = await getLeadForBusiness(session.business.id, id);
  if (!lead) return NextResponse.json({ error: "Conversation not found." }, { status: 404 });
  if (lead.optedOut) {
    return NextResponse.json({ error: "This conversation is closed." }, { status: 400 });
  }

  const body = await req.json().catch(() => ({}));
  const message = String(body?.message || "").trim();
  if (message.length < 8) {
    return NextResponse.json({ error: "Please enter a longer reply." }, { status: 400 });
  }

  const result = await ingestEnquiry({
    business: session.business,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    message,
    channel: lead.source === "email" ? "email" : "website",
    ip,
    leadId: lead.id,
  });

  const res = NextResponse.json({ ok: true, ...result });
  if (result.leadId) rememberCustomerLead(res, req, result.leadId);
  return res;
}

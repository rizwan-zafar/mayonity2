import { NextResponse } from "next/server";
import { enquirySchema } from "../schemas";
import { requireVisitorBusiness } from "../sandbox";
import { ingestEnquiry } from "../enquiry-service";
import { clientIp } from "../demo-limits";
import { rateLimit } from "../rate-limit";
import { rememberCustomerLead } from "../visitor";

export async function POST(req: Request) {
  const ctx = await requireVisitorBusiness();
  if (!ctx) return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });

  const ip = clientIp(req);
  if (!rateLimit(`enquire:${ip}`, 12, 60_000)) {
    return NextResponse.json({ error: "Too many enquiries. Try again shortly." }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid enquiry." }, { status: 400 });
  }
  if (parsed.data.website) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  const result = await ingestEnquiry({
    business: ctx.business,
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    message: parsed.data.message,
    channel: "website",
    ip,
  });

  const res = NextResponse.json({ ok: true, ...result });
  if (result.leadId) rememberCustomerLead(res, req, result.leadId);
  return res;
}

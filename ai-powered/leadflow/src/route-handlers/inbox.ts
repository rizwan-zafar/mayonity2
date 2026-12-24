import { NextResponse } from "next/server";
import { inboxSchema } from "../schemas";
import { requireVisitorBusiness } from "../sandbox";
import { ingestEnquiry } from "../enquiry-service";
import { clientIp } from "../demo-limits";
import { rateLimit } from "../rate-limit";

export async function POST(req: Request) {
  const ctx = await requireVisitorBusiness();
  if (!ctx) return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });

  const ip = clientIp(req);
  if (!rateLimit(`inbox:${ip}`, 20, 60_000)) {
    return NextResponse.json({ error: "Too many simulated emails. Try again shortly." }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const parsed = inboxSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid email." }, { status: 400 });
  }

  const result = await ingestEnquiry({
    business: ctx.business,
    name: parsed.data.fromName,
    email: parsed.data.fromEmail,
    message: parsed.data.body,
    channel: "email",
    subject: parsed.data.subject,
    providerMessageId: parsed.data.providerMessageId || `email-${parsed.data.fromEmail}-${parsed.data.subject}-${parsed.data.body.slice(0, 40)}`,
    ip,
  });

  return NextResponse.json({ ok: true, ...result });
}

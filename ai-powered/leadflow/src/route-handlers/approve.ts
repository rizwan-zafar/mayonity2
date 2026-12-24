import { NextResponse } from "next/server";
import { requireVisitorBusiness } from "../sandbox";
import { approveDraft } from "../enquiry-service";
import { draftApproveSchema } from "../schemas";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireVisitorBusiness();
  if (!session) return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });
  const { id } = await ctx.params;
  const body = await req.json().catch(() => ({}));
  const parsed = draftApproveSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please provide the draft text to send." }, { status: 400 });
  }
  const messageId = await approveDraft({
    businessId: session.business.id,
    leadId: id,
    messageId: parsed.data.messageId,
    content: parsed.data.content,
  });
  if (!messageId) return NextResponse.json({ error: "Draft not found." }, { status: 404 });
  return NextResponse.json({ ok: true, messageId });
}

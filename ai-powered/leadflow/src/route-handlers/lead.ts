import { NextResponse } from "next/server";
import { requireVisitorBusiness } from "../sandbox";
import { getLeadForBusiness, optOutLead, updateLead } from "../lead-service";
import { leadPatchSchema } from "../schemas";

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireVisitorBusiness();
  if (!session) return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });
  const { id } = await ctx.params;
  const lead = await getLeadForBusiness(session.business.id, id);
  if (!lead) return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  return NextResponse.json({ lead });
}

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireVisitorBusiness();
  if (!session) return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });
  const { id } = await ctx.params;
  const body = await req.json().catch(() => ({}));
  const parsed = leadPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid lead update." }, { status: 400 });
  }
  const lead = await updateLead({ businessId: session.business.id, leadId: id, ...parsed.data });
  if (!lead) return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  return NextResponse.json({ lead });
}

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireVisitorBusiness();
  if (!session) return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });
  const { id } = await ctx.params;
  const body = await req.json().catch(() => ({}));
  if (body?.action === "optout") {
    const lead = await optOutLead(session.business.id, id);
    if (!lead) return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    return NextResponse.json({ lead });
  }
  return NextResponse.json({ error: "Unknown action." }, { status: 400 });
}

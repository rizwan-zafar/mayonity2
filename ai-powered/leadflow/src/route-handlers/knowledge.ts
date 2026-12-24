import { NextResponse } from "next/server";
import { leadflowDb } from "../db";
import { requireVisitorBusiness } from "../sandbox";
import { knowledgeItemSchema } from "../schemas";
import { logAudit } from "../audit";
import { z } from "zod";

export async function GET() {
  const session = await requireVisitorBusiness();
  if (!session) return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });
  const items = await leadflowDb.knowledgeItem.findMany({
    where: { businessId: session.business.id },
    orderBy: [{ type: "asc" }, { title: "asc" }],
  });
  return NextResponse.json({ items, business: session.business });
}

export async function PUT(req: Request) {
  const session = await requireVisitorBusiness();
  if (!session) return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });
  const body = await req.json().catch(() => ({}));
  const parsed = z.object({ items: z.array(knowledgeItemSchema) }).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid knowledge base." }, { status: 400 });
  }

  for (const item of parsed.data.items) {
    if (item.id) {
      const existing = await leadflowDb.knowledgeItem.findFirst({
        where: { id: item.id, businessId: session.business.id },
      });
      if (!existing) continue;
      await leadflowDb.knowledgeItem.update({
        where: { id: existing.id },
        data: {
          type: item.type,
          title: item.title,
          content: item.content,
          active: item.active ?? existing.active,
        },
      });
    } else {
      await leadflowDb.knowledgeItem.create({
        data: {
          businessId: session.business.id,
          type: item.type,
          title: item.title,
          content: item.content,
          active: item.active ?? true,
        },
      });
    }
  }

  await logAudit({
    businessId: session.business.id,
    action: "knowledge_updated",
    entityType: "knowledge",
  });
  return NextResponse.json({ ok: true });
}

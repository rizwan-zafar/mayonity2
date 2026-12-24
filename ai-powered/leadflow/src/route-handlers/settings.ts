import { NextResponse } from "next/server";
import { leadflowDb } from "../db";
import { requireVisitorBusiness } from "../sandbox";
import { settingsSchema } from "../schemas";
import { logAudit } from "../audit";

export async function GET() {
  const session = await requireVisitorBusiness();
  if (!session) return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });
  return NextResponse.json({ settings: session.business });
}

export async function PATCH(req: Request) {
  const session = await requireVisitorBusiness();
  if (!session) return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });
  const body = await req.json().catch(() => ({}));
  const parsed = settingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid settings." }, { status: 400 });
  }
  const settings = await leadflowDb.business.update({
    where: { id: session.business.id },
    data: parsed.data,
  });
  await logAudit({
    businessId: session.business.id,
    action: "settings_updated",
    entityType: "business",
    entityId: session.business.id,
  });
  return NextResponse.json({ settings });
}

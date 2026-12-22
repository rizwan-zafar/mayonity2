import { NextResponse } from "next/server";
import { requireIntakeSession } from "../auth";
import { intakeDb } from "../db";
import { logAudit } from "../audit";
import { getVisitorId } from "../visitor";

export async function POST(
  req: Request,
  ctx: { params: Promise<{ id: string; action: string }> },
) {
  const session = await requireIntakeSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id, action } = await ctx.params;
  const body = await req.json().catch(() => ({}));
  const statusMap: Record<string, string> = {
    approve: "approved",
    hold: "on_hold",
    reject: "rejected",
  };
  const status = statusMap[action];
  if (!status) return NextResponse.json({ error: "Unknown action" }, { status: 400 });

  const sessionId = await getVisitorId();
  const invoice = sessionId
    ? await intakeDb.intakeInvoice.findFirst({ where: { id, sessionId } })
    : null;
  if (!invoice) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (status === "approved") {
    let flags: { open: boolean }[] = [];
    try {
      flags = JSON.parse(invoice.flags || "[]");
    } catch {
      flags = [];
    }
    const open = flags.filter((f) => f.open);
    if (open.length && !body.acknowledgedFlags) {
      return NextResponse.json(
        { error: "Open flags require acknowledgement." },
        { status: 400 },
      );
    }
  }

  await intakeDb.intakeInvoice.update({ where: { id }, data: { status } });
  await logAudit({ invoiceId: id, action: `status_${status}` });
  return NextResponse.json({ ok: true, status });
}
import { NextResponse } from "next/server";
import { requireIntakeSession } from "../auth";
import { intakeDb } from "../db";
import { invoicePatchSchema } from "../schemas";
import { logAudit } from "../audit";
import { getVisitorId } from "../visitor";
import { computeFlagsForInvoice, persistFlags } from "../invoice-service";

function parseDateInput(iso: string | null | undefined) {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00.000Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireIntakeSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await ctx.params;
  const sessionId = await getVisitorId();
  const invoice = sessionId
    ? await intakeDb.intakeInvoice.findFirst({ where: { id, sessionId }, include: { file: true } })
    : null;
  if (!invoice) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ invoice });
}

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireIntakeSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await ctx.params;
  const body = await req.json().catch(() => null);
  const parsed = invoicePatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data." }, { status: 400 });
  }

  const sessionId = await getVisitorId();
  const before = sessionId
    ? await intakeDb.intakeInvoice.findFirst({ where: { id, sessionId } })
    : null;
  if (!before) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const p = parsed.data;
  const data: Record<string, unknown> = {};
  const audits: { field: string; old: string | null; new: string | null }[] = [];

  const assign = (field: string, key: string, val: unknown) => {
    if (val === undefined) return;
    const old = (before as Record<string, unknown>)[key];
    data[key] = val;
    if (String(old ?? "") !== String(val ?? "")) {
      audits.push({ field, old: old == null ? null : String(old), new: val == null ? null : String(val) });
    }
  };

  assign("supplierName", "supplierName", p.supplierName);
  assign("supplierAbn", "supplierAbn", p.supplierAbn);
  assign("invoiceNumber", "invoiceNumber", p.invoiceNumber);
  if (p.invoiceDate !== undefined) {
    assign("invoiceDate", "invoiceDate", parseDateInput(p.invoiceDate));
  }
  if (p.dueDate !== undefined) {
    assign("dueDate", "dueDate", parseDateInput(p.dueDate));
  }
  assign("currency", "currency", p.currency);
  if (p.lineItems) assign("lineItems", "lineItems", JSON.stringify(p.lineItems));
  assign("subtotal", "subtotal", p.subtotal);
  assign("gstAmount", "gstAmount", p.gstAmount);
  assign("total", "total", p.total);
  assign("notes", "notes", p.notes);

  await intakeDb.intakeInvoice.update({ where: { id }, data });
  const flags = await computeFlagsForInvoice(id);
  await persistFlags(id, flags);

  for (const a of audits) {
    await logAudit({
      invoiceId: id,
      action: "field_update",
      field: a.field,
      oldValue: a.old,
      newValue: a.new,
    });
  }

  const invoice = await intakeDb.intakeInvoice.findUnique({
    where: { id },
    include: { file: true },
  });
  return NextResponse.json({ invoice });
}
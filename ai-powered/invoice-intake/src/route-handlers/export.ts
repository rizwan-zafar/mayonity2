import { NextResponse } from "next/server";
import { requireIntakeSession } from "../auth";
import { intakeDb } from "../db";
import { getSettings } from "../settings";
import { buildCsvRows, toCsvString } from "../csv";
import { logAudit } from "../audit";
import { getVisitorId } from "../visitor";

export async function POST(req: Request) {
  const session = await requireIntakeSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const sessionId = await getVisitorId();
  if (!sessionId) return NextResponse.json({ error: "No invoices to export." }, { status: 400 });
  const body = await req.json().catch(() => ({}));
  const includeExported = Boolean(body.includeExported);
  const ids = Array.isArray(body.ids) ? body.ids.filter((x) => typeof x === "string") : [];

  const where: {
    status: string;
    sessionId: string;
    id?: { in: string[] };
    exports?: { none: Record<string, never> };
  } = { status: "approved", sessionId };

  if (ids.length) where.id = { in: ids };
  if (!includeExported) where.exports = { none: {} };

  const invoices = await intakeDb.intakeInvoice.findMany({ where, orderBy: { invoiceDate: "asc" } });
  if (!invoices.length) {
    return NextResponse.json({ error: "No invoices to export." }, { status: 400 });
  }

  const settings = await getSettings();
  const csv = buildCsvRows(invoices, settings);
  const batch = await intakeDb.intakeExportBatch.create({
    data: {
      rowCount: invoices.length,
      exports: {
        create: invoices.map((inv) => ({ invoiceId: inv.id })),
      },
    },
  });

  for (const inv of invoices) {
    await logAudit({ invoiceId: inv.id, action: "exported", newValue: batch.id });
  }

  const content = toCsvString(csv);
  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="invoices-${batch.id}.csv"`,
    },
  });
}
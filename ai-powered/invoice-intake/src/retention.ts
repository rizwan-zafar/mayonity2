import { intakeDb } from "./db";
import { deleteStoredFile } from "./files";

export function demoRetentionHours(): number {
  const n = Number.parseInt(process.env.DEMO_RETENTION_HOURS ?? "", 10);
  return Number.isFinite(n) && n > 0 ? n : 24;
}

function chunks<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

/** Deletes demo invoices, their audit rows and exports, and uploaded files nobody references any more. */
export async function purgeOldDemoData(now = Date.now()) {
  const cutoff = new Date(now - demoRetentionHours() * 3600_000);

  const old = await intakeDb.intakeInvoice.findMany({
    where: { createdAt: { lt: cutoff } },
    select: { id: true },
  });
  const ids = old.map((o) => o.id);
  for (const part of chunks(ids, 400)) {
    await intakeDb.intakeAuditLog.deleteMany({ where: { invoiceId: { in: part } } });
    await intakeDb.intakeInvoiceExport.deleteMany({ where: { invoiceId: { in: part } } });
    await intakeDb.intakeInvoice.deleteMany({ where: { id: { in: part } } });
  }
  await intakeDb.intakeAuditLog.deleteMany({ where: { createdAt: { lt: cutoff }, invoiceId: null } });

  const emptyBatches = await intakeDb.intakeExportBatch.findMany({
    where: { createdAt: { lt: cutoff }, exports: { none: {} } },
    select: { id: true },
  });
  for (const part of chunks(emptyBatches.map((b) => b.id), 400)) {
    await intakeDb.intakeExportBatch.deleteMany({ where: { id: { in: part } } });
  }

  const orphans = await intakeDb.intakeFile.findMany({
    where: { createdAt: { lt: cutoff }, invoices: { none: {} } },
  });
  for (const file of orphans) {
    await deleteStoredFile(file.storagePath);
    await intakeDb.intakeFile.delete({ where: { id: file.id } });
  }
  return { invoices: ids.length, files: orphans.length };
}

let lastRun = 0;

/** Runs the purge at most every 10 minutes per server process; never throws into an upload. */
export async function maybePurgeOldDemoData() {
  const now = Date.now();
  if (now - lastRun < 10 * 60_000) return;
  lastRun = now;
  try {
    await purgeOldDemoData(now);
  } catch (e) {
    console.error("intake retention failed", e instanceof Error ? e.message : e);
  }
}

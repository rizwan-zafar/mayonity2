import { deleteStoredFile, readStoredFile } from "./files";
import { intakeDb } from "./db";
import { extractFromDocument } from "./extraction";
import { logAudit } from "./audit";
import { getSettings } from "./settings";
import { allowLiveExtraction, LIVE_EXTRACTION_ACTION } from "./demo-limits";
import { isMockExtraction } from "./extraction-mode";
import { maybePurgeOldDemoData } from "./retention";
import { sampleFixtureForHash } from "./sample-fixtures";
import { invoiceToRuleData, runRules } from "./rules";
import type { IntakeFlag } from "./schemas";
import type { ExtractionResult } from "./schemas";

function parseDateInput(iso: string | null | undefined): Date | null {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00.000Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}

function extractionToInvoice(data: ExtractionResult) {
  return {
    supplierName: data.supplier_name,
    supplierAbn: data.supplier_abn,
    invoiceNumber: data.invoice_number,
    invoiceDate: parseDateInput(data.invoice_date),
    dueDate: parseDateInput(data.due_date),
    currency: data.currency ?? "AUD",
    lineItems: JSON.stringify(data.line_items ?? []),
    subtotal: data.subtotal,
    gstAmount: data.gst_amount,
    total: data.total,
    notes: data.notes,
    fieldConfidence: JSON.stringify(data.field_confidence ?? {}),
  };
}

async function duplicateContext(
  sessionId: string | null,
  supplierName: string | null,
  invoiceNumber: string | null,
  fileHash: string,
  excludeInvoiceId?: string,
) {
  // Only this visitor's own invoices count, so nothing leaks between visitors.
  if (!sessionId) return { duplicateSupplierInvoice: false, duplicateFileHash: false };
  const mine = { sessionId, ...(excludeInvoiceId ? { id: { not: excludeInvoiceId } } : {}) };
  let duplicateSupplierInvoice = false;
  if (supplierName && invoiceNumber) {
    const existing = await intakeDb.intakeInvoice.findFirst({
      where: { status: "approved", supplierName, invoiceNumber, ...mine },
    });
    duplicateSupplierInvoice = Boolean(existing);
  }
  const sameFile = await intakeDb.intakeInvoice.findFirst({
    where: { file: { sha256: fileHash }, ...mine },
  });
  return { duplicateSupplierInvoice, duplicateFileHash: Boolean(sameFile) };
}

export async function computeFlagsForInvoice(invoiceId: string): Promise<IntakeFlag[]> {
  const invoice = await intakeDb.intakeInvoice.findUnique({
    where: { id: invoiceId },
    include: { file: true },
  });
  if (!invoice) return [];
  const settings = await getSettings();
  const data = invoiceToRuleData(invoice);
  const dup = await duplicateContext(
    invoice.sessionId,
    invoice.supplierName,
    invoice.invoiceNumber,
    invoice.file.sha256,
    invoice.id,
  );
  return runRules({
    data,
    gstRate: settings.gstRate,
    confidenceThreshold: settings.confidenceThreshold,
    ...dup,
  });
}

export async function persistFlags(invoiceId: string, flags: IntakeFlag[]) {
  await intakeDb.intakeInvoice.update({
    where: { id: invoiceId },
    data: { flags: JSON.stringify(flags) },
  });
}

async function finishExtraction(
  invoiceId: string,
  extracted: Awaited<ReturnType<typeof extractFromDocument>>,
  fileHash: string,
  sessionId: string | null,
) {
  const settings = await getSettings();

  if (extracted.ok === false) {
    const failureMessage = extracted.error;
    await intakeDb.intakeInvoice.update({
      where: { id: invoiceId },
      data: { status: "extraction_failed" },
    });
    await logAudit({ invoiceId, action: "extraction_failed", newValue: failureMessage });
    return { ok: false as const, error: failureMessage };
  }

  const fields = extractionToInvoice(extracted.data);
  const dup = await duplicateContext(sessionId, fields.supplierName, fields.invoiceNumber, fileHash, invoiceId);
  const flags = runRules({
    data: extracted.data,
    gstRate: settings.gstRate,
    confidenceThreshold: settings.confidenceThreshold,
    ...dup,
  });

  await intakeDb.intakeInvoice.update({
    where: { id: invoiceId },
    data: {
      ...fields,
      status: "in_review",
      flags: JSON.stringify(flags),
    },
  });
  await logAudit({ invoiceId, action: "extraction_complete" });
  return { ok: true as const };
}

export type ExtractContext = { sessionId: string; ip: string };

export class DemoLimitError extends Error {
  constructor() {
    super("DEMO_LIMIT");
  }
}

/** Bundled sample files use fixed fictional data; everything else uses the AI, within the demo caps. */
async function extractWithDemoRules(buffer: Buffer, mimeType: string, fileHash: string, ip: string) {
  const sample = await sampleFixtureForHash(fileHash);
  if (sample) return { extracted: { ok: true as const, data: sample }, live: false };
  if (isMockExtraction()) {
    return { extracted: await extractFromDocument({ buffer, mimeType }), live: false };
  }
  if (!(await allowLiveExtraction(ip))) throw new DemoLimitError();
  return { extracted: await extractFromDocument({ buffer, mimeType }), live: true };
}

export async function reExtractInvoice(invoiceId: string, ctx: ExtractContext) {
  const invoice = await intakeDb.intakeInvoice.findFirst({
    where: { id: invoiceId, sessionId: ctx.sessionId },
    include: { file: true },
  });
  if (!invoice) return { ok: false as const, error: "not_found" };

  const buffer = await readStoredFile(invoice.file.storagePath);
  const { extracted, live } = await extractWithDemoRules(buffer, invoice.file.mimeType, invoice.file.sha256, ctx.ip);

  await intakeDb.intakeInvoice.update({
    where: { id: invoiceId },
    data: { status: "extracting" },
  });
  await logAudit({ invoiceId, action: "reextract_started" });
  if (live) await logAudit({ invoiceId, action: LIVE_EXTRACTION_ACTION });
  return finishExtraction(invoiceId, extracted, invoice.file.sha256, ctx.sessionId);
}

export async function processUpload(
  buffer: Buffer,
  mimeType: string,
  originalName: string,
  ctx: ExtractContext,
) {
  await maybePurgeOldDemoData();
  const { saveUpload } = await import("./files");
  const stored = await saveUpload(buffer, mimeType, originalName);
  // Decide first (may throw DemoLimitError) so a refused upload leaves no row behind.
  let decided: Awaited<ReturnType<typeof extractWithDemoRules>>;
  try {
    decided = await extractWithDemoRules(buffer, mimeType, stored.hash, ctx.ip);
  } catch (e) {
    const known = await intakeDb.intakeFile.findUnique({ where: { sha256: stored.hash } });
    if (!known) await deleteStoredFile(stored.storagePath);
    throw e;
  }
  const { extracted, live } = decided;

  let file = await intakeDb.intakeFile.findUnique({ where: { sha256: stored.hash } });
  if (!file) {
    file = await intakeDb.intakeFile.create({
      data: {
        storagePath: stored.storagePath,
        sha256: stored.hash,
        mimeType: stored.mimeType,
        sizeBytes: stored.sizeBytes,
        originalName: stored.originalName,
        isSample: false,
      },
    });
  }

  const invoice = await intakeDb.intakeInvoice.create({
    data: { status: "extracting", fileId: file.id, sessionId: ctx.sessionId },
  });

  await logAudit({ invoiceId: invoice.id, action: "upload" });
  if (live) await logAudit({ invoiceId: invoice.id, action: LIVE_EXTRACTION_ACTION });
  await finishExtraction(invoice.id, extracted, stored.hash, ctx.sessionId);
  return invoice.id;
}

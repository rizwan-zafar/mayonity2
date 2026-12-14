import { readStoredFile } from "./files";
import { intakeDb } from "./db";
import { extractFromDocument } from "./extraction";
import { logAudit } from "./audit";
import { getSettings } from "./settings";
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
  supplierName: string | null,
  invoiceNumber: string | null,
  fileHash: string,
  excludeInvoiceId?: string,
) {
  let duplicateSupplierInvoice = false;
  if (supplierName && invoiceNumber) {
    const existing = await intakeDb.intakeInvoice.findFirst({
      where: {
        status: "approved",
        supplierName,
        invoiceNumber,
        ...(excludeInvoiceId ? { id: { not: excludeInvoiceId } } : {}),
      },
    });
    duplicateSupplierInvoice = Boolean(existing);
  }
  const fileRow = await intakeDb.intakeFile.findFirst({ where: { sha256: fileHash } });
  const duplicateFileHash = Boolean(fileRow);
  return { duplicateSupplierInvoice, duplicateFileHash };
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
  const dup = await duplicateContext(fields.supplierName, fields.invoiceNumber, fileHash, invoiceId);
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

export async function reExtractInvoice(invoiceId: string) {
  const invoice = await intakeDb.intakeInvoice.findUnique({
    where: { id: invoiceId },
    include: { file: true },
  });
  if (!invoice) return { ok: false as const, error: "not_found" };

  await intakeDb.intakeInvoice.update({
    where: { id: invoiceId },
    data: { status: "extracting" },
  });
  await logAudit({ invoiceId, action: "reextract_started" });

  const buffer = await readStoredFile(invoice.file.storagePath);
  const extracted = await extractFromDocument({ buffer, mimeType: invoice.file.mimeType });
  return finishExtraction(invoiceId, extracted, invoice.file.sha256);
}

export async function processUpload(buffer: Buffer, mimeType: string, originalName: string) {
  const { saveUpload } = await import("./files");
  const stored = await saveUpload(buffer, mimeType, originalName);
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
    data: {
      status: "extracting",
      fileId: file.id,
    },
  });

  await logAudit({ invoiceId: invoice.id, action: "upload" });

  const extracted = await extractFromDocument({ buffer, mimeType });
  await finishExtraction(invoice.id, extracted, stored.hash);
  return invoice.id;
}
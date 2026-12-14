import { isValidAbn } from "./abn";
import type { ExtractionResult, IntakeFlag } from "./schemas";

const TOLERANCE = 0.01;

export type RuleInput = {
  data: Pick<
    ExtractionResult,
    | "supplier_name"
    | "supplier_abn"
    | "invoice_number"
    | "invoice_date"
    | "due_date"
    | "line_items"
    | "subtotal"
    | "gst_amount"
    | "total"
    | "field_confidence"
  >;
  gstRate: number;
  confidenceThreshold: number;
  duplicateSupplierInvoice: boolean;
  duplicateFileHash: boolean;
  now?: Date;
};

function flag(code: string, severity: "warn" | "error", message: string): IntakeFlag {
  return { id: code, code, severity, message, open: true };
}

function parseDate(iso: string | null): Date | null {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const d = new Date(`${iso}T12:00:00.000Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}

const REQUIRED: (keyof ExtractionResult)[] = [
  "supplier_name",
  "invoice_number",
  "invoice_date",
  "total",
];

export function runRules(input: RuleInput): IntakeFlag[] {
  const { data, gstRate, confidenceThreshold, duplicateSupplierInvoice, duplicateFileHash } =
    input;
  const now = input.now ?? new Date();
  const flags: IntakeFlag[] = [];
  const conf = data.field_confidence ?? {};

  for (const field of REQUIRED) {
    const val = data[field as keyof typeof data];
    const missing =
      val === null ||
      val === undefined ||
      (typeof val === "string" && val.trim() === "");
    if (missing) {
      flags.push(flag(`required_${field}`, "error", `Required field missing: ${field}.`));
    }
    const c = conf[field as string];
    if (c !== undefined && c < confidenceThreshold) {
      flags.push(
        flag(
          `confidence_${field}`,
          "warn",
          `Low confidence on ${field} (${Math.round(c * 100)}%). Please verify.`,
        ),
      );
    }
  }

  if (data.subtotal != null && data.gst_amount != null && data.total != null) {
    const sum = data.subtotal + data.gst_amount;
    if (Math.abs(sum - data.total) > TOLERANCE) {
      flags.push(
        flag(
          "total_mismatch",
          "error",
          `Subtotal plus GST ($${sum.toFixed(2)}) does not equal total ($${data.total.toFixed(2)}).`,
        ),
      );
    }
  }

  if (data.subtotal != null && data.gst_amount != null && data.subtotal > 0) {
    const expectedGst = data.subtotal * gstRate;
    if (Math.abs(data.gst_amount - expectedGst) > TOLERANCE) {
      flags.push(
        flag(
          "gst_rate",
          "warn",
          `GST is not ${gstRate * 100}% of subtotal (expected about $${expectedGst.toFixed(2)}).`,
        ),
      );
    }
  }

  if (data.supplier_abn && !isValidAbn(data.supplier_abn)) {
    flags.push(flag("abn_invalid", "error", "ABN does not pass the checksum."));
  }

  const invD = parseDate(data.invoice_date);
  const dueD = parseDate(data.due_date);
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12));

  if (invD && invD > today) {
    flags.push(flag("invoice_future", "error", "Invoice date cannot be in the future."));
  }
  if (invD && dueD && dueD < invD) {
    flags.push(flag("due_before_invoice", "error", "Due date is before invoice date."));
  }

  if (duplicateSupplierInvoice) {
    flags.push(
      flag(
        "duplicate_invoice",
        "warn",
        "An approved invoice with this supplier and invoice number already exists.",
      ),
    );
  }
  if (duplicateFileHash) {
    flags.push(flag("duplicate_file", "warn", "This exact file was uploaded before."));
  }

  if (data.line_items?.length && data.subtotal != null) {
    const sum = data.line_items.reduce((acc, li) => acc + (li.amount ?? 0), 0);
    if (Math.abs(sum - data.subtotal) > TOLERANCE) {
      flags.push(
        flag(
          "line_sum",
          "error",
          `Line items sum ($${sum.toFixed(2)}) does not match subtotal ($${data.subtotal.toFixed(2)}).`,
        ),
      );
    }
  }

  return flags;
}

export function invoiceToRuleData(invoice: {
  supplierName: string | null;
  supplierAbn: string | null;
  invoiceNumber: string | null;
  invoiceDate: Date | null;
  dueDate: Date | null;
  lineItems: string;
  subtotal: number | null;
  gstAmount: number | null;
  total: number | null;
  fieldConfidence: string;
}): RuleInput["data"] {
  const toIso = (d: Date | null) => (d ? d.toISOString().slice(0, 10) : null);
  let lineItems: ExtractionResult["line_items"] = [];
  let fieldConfidence: Record<string, number> = {};
  try {
    lineItems = JSON.parse(invoice.lineItems || "[]");
  } catch {
    lineItems = [];
  }
  try {
    fieldConfidence = JSON.parse(invoice.fieldConfidence || "{}");
  } catch {
    fieldConfidence = {};
  }
  return {
    supplier_name: invoice.supplierName,
    supplier_abn: invoice.supplierAbn,
    invoice_number: invoice.invoiceNumber,
    invoice_date: toIso(invoice.invoiceDate),
    due_date: toIso(invoice.dueDate),
    line_items: lineItems,
    subtotal: invoice.subtotal,
    gst_amount: invoice.gstAmount,
    total: invoice.total,
    field_confidence: fieldConfidence,
  };
}
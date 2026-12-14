import type { IntakeSetting } from "./generated/client";

export type CsvInvoiceRow = {
  supplierName: string;
  invoiceNumber: string;
  invoiceDate: Date | null;
  dueDate: Date | null;
  description: string;
  quantity: number;
  unitAmount: number;
  taxAmount: number;
  total: number;
  accountCode: string;
  taxType: string;
  currency: string;
};

const XERO_HEADERS = [
  "*ContactName",
  "EmailAddress",
  "POAddressLine1",
  "POAddressLine2",
  "POAddressLine3",
  "POAddressLine4",
  "POCity",
  "PORegion",
  "POPostalCode",
  "POCountry",
  "*InvoiceNumber",
  "*InvoiceDate",
  "*DueDate",
  "Total",
  "InventoryItemCode",
  "Description",
  "*Quantity",
  "*UnitAmount",
  "*AccountCode",
  "*TaxType",
  "TaxAmount",
  "TrackingName1",
  "TrackingOption1",
  "TrackingName2",
  "TrackingOption2",
  "Currency",
] as const;

const GENERIC_HEADERS = [
  "ContactName",
  "InvoiceNumber",
  "InvoiceDate",
  "DueDate",
  "Description",
  "Quantity",
  "UnitAmount",
  "TaxAmount",
  "Total",
  "AccountCode",
  "TaxType",
] as const;

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function formatDate(d: Date | null, format: string): string {
  if (!d) return "";
  const day = pad2(d.getUTCDate());
  const month = pad2(d.getUTCMonth() + 1);
  const year = d.getUTCFullYear();
  if (format === "DD/MM/YYYY") return `${day}/${month}/${year}`;
  if (format === "MM/DD/YYYY") return `${month}/${day}/${year}`;
  return `${year}-${month}-${day}`;
}

function money(n: number) {
  return n.toFixed(2);
}

function escapeCsv(val: string) {
  if (/[",\n\r]/.test(val)) return `"${val.replace(/"/g, '""')}"`;
  return val;
}

export function buildCsvRows(
  invoices: {
    supplierName: string | null;
    invoiceNumber: string | null;
    invoiceDate: Date | null;
    dueDate: Date | null;
    lineItems: string;
    subtotal: number | null;
    gstAmount: number | null;
    total: number | null;
    currency: string | null;
  }[],
  settings: IntakeSetting,
): { headers: string[]; lines: string[] } {
  const preset = settings.csvPreset === "xero" ? "xero" : "generic";
  const dateFormat = preset === "xero" ? "DD/MM/YYYY" : settings.csvDateFormat;
  const accountCode = settings.defaultAccountCode;
  const taxType = settings.defaultTaxType;

  const rows: CsvInvoiceRow[] = [];
  for (const inv of invoices) {
    let items: { description: string | null; quantity: number | null; unit_price: number | null; amount: number | null }[] =
      [];
    try {
      items = JSON.parse(inv.lineItems || "[]");
    } catch {
      items = [];
    }
    if (!items.length) {
      items = [
        {
          description: "Line item",
          quantity: 1,
          unit_price: inv.subtotal ?? inv.total ?? 0,
          amount: inv.subtotal ?? inv.total ?? 0,
        },
      ];
    }
    const lineCount = items.length;
    const gstPerLine =
      inv.gstAmount != null && lineCount > 0 ? inv.gstAmount / lineCount : 0;
    for (const li of items) {
      rows.push({
        supplierName: inv.supplierName ?? "",
        invoiceNumber: inv.invoiceNumber ?? "",
        invoiceDate: inv.invoiceDate,
        dueDate: inv.dueDate,
        description: li.description ?? "",
        quantity: li.quantity ?? 1,
        unitAmount: li.unit_price ?? li.amount ?? 0,
        taxAmount: gstPerLine,
        total: inv.total ?? 0,
        accountCode,
        taxType,
        currency: inv.currency ?? "AUD",
      });
    }
  }

  if (preset === "xero") {
    const headerLine = XERO_HEADERS.join(",");
    const lines = rows.map((r) =>
      [
        r.supplierName,
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        r.invoiceNumber,
        formatDate(r.invoiceDate, dateFormat),
        formatDate(r.dueDate, dateFormat),
        "",
        "",
        r.description,
        String(r.quantity),
        money(r.unitAmount),
        r.accountCode,
        r.taxType,
        money(r.taxAmount),
        "",
        "",
        "",
        "",
        r.currency,
      ]
        .map(escapeCsv)
        .join(","),
    );
    return { headers: [...XERO_HEADERS], lines: [headerLine, ...lines] };
  }

  const headerLine = GENERIC_HEADERS.join(",");
  const lines = rows.map((r) =>
    [
      r.supplierName,
      r.invoiceNumber,
      formatDate(r.invoiceDate, dateFormat),
      formatDate(r.dueDate, dateFormat),
      r.description,
      String(r.quantity),
      money(r.unitAmount),
      money(r.taxAmount),
      money(r.total),
      r.accountCode,
      r.taxType,
    ]
      .map(escapeCsv)
      .join(","),
  );
  return { headers: [...GENERIC_HEADERS], lines: [headerLine, ...lines] };
}

export function toCsvString(result: { lines: string[] }) {
  return `${result.lines.join("\r\n")}\r\n`;
}
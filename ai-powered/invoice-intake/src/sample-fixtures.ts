import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { ExtractionResult } from "./schemas";

/** Fixed, fictional extraction results for the bundled sample invoices (no AI call, no quota used). */
const conf = { supplier_name: 0.95, invoice_number: 0.95, invoice_date: 0.95, total: 0.97 };

function fx(
  supplier: string,
  abn: string | null,
  no: string,
  date: string,
  due: string | null,
  desc: string,
  qty: number,
  unit: number,
  amount: number,
  subtotal: number,
  gst: number,
  total: number,
): ExtractionResult {
  return {
    supplier_name: supplier,
    supplier_abn: abn,
    invoice_number: no,
    invoice_date: date,
    due_date: due,
    currency: "AUD",
    line_items: [{ description: desc, quantity: qty, unit_price: unit, amount }],
    subtotal,
    gst_amount: gst,
    total,
    notes: null,
    field_confidence: conf,
  };
}

const BY_NAME: Record<string, ExtractionResult> = {
  "sample-1-fake-widgets.pdf": fx("Fake Widgets Pty Ltd", "51824753556", "INV-FW-1001", "2025-11-01", "2025-11-30", "Professional services", 2, 150, 300, 300, 30, 330),
  "sample-2-ocean-stationery.pdf": {
    ...fx("Ocean Stationery (Demo)", "53004085616", "OS-882", "2025-10-15", "2025-11-14", "A4 paper reams", 10, 8, 80, 120, 12, 132),
    line_items: [
      { description: "A4 paper reams", quantity: 10, unit_price: 8, amount: 80 },
      { description: "Toner cartridge", quantity: 1, unit_price: 40, amount: 40 },
    ],
  },
  "sample-3-bad-totals.pdf": fx("Wrong Totals Demo Ltd", "51824753556", "BAD-1", "2025-09-01", "2025-09-30", "Equipment hire", 1, 200, 200, 200, 20, 999),
  "sample-4-catering.png": fx("Demo Catering Co", null, "CAT-441", "2025-12-05", null, "Event catering", 1, 420, 420, 420, 42, 462),
  "sample-4-catering.jpg": fx("Demo Catering Co", null, "CAT-441", "2025-12-05", null, "Event catering", 1, 420, 420, 420, 42, 462),
  "sample-5-cleaning.png": fx("Sparkle Clean (Demo)", null, "SC-12", "2025-12-01", null, "Office clean", 1, 180, 180, 180, 18, 198),
  "sample-6-consulting.pdf": fx("Harbour Consulting (Fake)", "51824753556", "HC-77", "2025-08-20", "2025-09-19", "Monthly retainer", 1, 500, 500, 500, 50, 550),
};

function sampleDir() {
  return path.join(process.cwd(), "ai-powered/invoice-intake/sample-invoices");
}

export const SAMPLE_FILE_NAMES = Object.keys(BY_NAME);

let hashIndex: Promise<Map<string, ExtractionResult>> | null = null;

async function buildIndex() {
  const index = new Map<string, ExtractionResult>();
  let names: string[] = [];
  try {
    names = await readdir(sampleDir());
  } catch {
    return index;
  }
  for (const name of names) {
    const fixture = BY_NAME[name];
    if (!fixture) continue;
    const buf = await readFile(path.join(sampleDir(), name));
    index.set(createHash("sha256").update(buf).digest("hex"), fixture);
  }
  return index;
}

/**
 * The fixture for a file, only when its bytes match one of the bundled sample files exactly
 * (renaming another file to "sample-1-..." does not match).
 */
export async function sampleFixtureForHash(sha256: string): Promise<ExtractionResult | null> {
  hashIndex ??= buildIndex();
  return (await hashIndex).get(sha256) ?? null;
}

export function isSampleFileName(name: string): boolean {
  return Object.hasOwn(BY_NAME, name);
}

export function sampleFilePath(name: string): string | null {
  return isSampleFileName(name) ? path.join(sampleDir(), name) : null;
}

import { describe, expect, it } from "vitest";
import { isValidAbn } from "../src/abn";
import { runRules } from "../src/rules";

describe("abn", () => {
  it("validates known test ABN", () => {
    expect(isValidAbn("51824753556")).toBe(true);
    expect(isValidAbn("12345678901")).toBe(false);
  });
});

describe("runRules", () => {
  const base = {
    supplier_name: "Acme",
    supplier_abn: "51824753556",
    invoice_number: "INV-1",
    invoice_date: "2025-06-01",
    due_date: "2025-06-30",
    line_items: [{ description: "Item", quantity: 1, unit_price: 100, amount: 100 }],
    subtotal: 100,
    gst_amount: 10,
    total: 110,
    field_confidence: { supplier_name: 0.95, invoice_number: 0.9, invoice_date: 0.9, total: 0.9 },
  };

  it("passes balanced invoice", () => {
    const flags = runRules({
      data: base,
      gstRate: 0.1,
      confidenceThreshold: 0.8,
      duplicateSupplierInvoice: false,
      duplicateFileHash: false,
      now: new Date("2025-06-15T12:00:00Z"),
    });
    expect(flags.find((f) => f.code === "total_mismatch")).toBeUndefined();
  });

  it("flags total mismatch", () => {
    const flags = runRules({
      data: { ...base, total: 120 },
      gstRate: 0.1,
      confidenceThreshold: 0.8,
      duplicateSupplierInvoice: false,
      duplicateFileHash: false,
    });
    expect(flags.some((f) => f.code === "total_mismatch")).toBe(true);
  });
});
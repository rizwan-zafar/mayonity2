import { describe, expect, it } from "vitest";
import { buildCsvRows, formatDate } from "../src/csv";

describe("csv", () => {
  it("formats AU dates for Xero", () => {
    const d = new Date("2025-03-15T12:00:00.000Z");
    expect(formatDate(d, "DD/MM/YYYY")).toBe("15/03/2025");
  });

  it("generic headers", () => {
    const { headers, lines } = buildCsvRows(
      [
        {
          supplierName: "Demo Co",
          invoiceNumber: "X1",
          invoiceDate: new Date("2025-01-10T12:00:00.000Z"),
          dueDate: null,
          lineItems: JSON.stringify([{ description: "Work", quantity: 1, unit_price: 50, amount: 50 }]),
          subtotal: 50,
          gstAmount: 5,
          total: 55,
          currency: "AUD",
        },
      ],
      {
        id: 1,
        defaultAccountCode: "400",
        defaultTaxType: "GST on Expenses",
        gstRate: 0.1,
        confidenceThreshold: 0.8,
        csvPreset: "generic",
        csvDateFormat: "YYYY-MM-DD",
        csvColumnMap: "{}",
        retentionDays: 90,
      },
    );
    expect(headers[0]).toBe("ContactName");
    expect(lines[0]).toContain("ContactName");
    expect(lines[1]).toContain("Demo Co");
  });
});
import type { LineItemRow } from "./components/LineItemsEditor";

export function lineAmount(row: LineItemRow): number {
  if (row.amount != null && !Number.isNaN(row.amount)) return row.amount;
  const q = row.quantity ?? 0;
  const u = row.unit_price ?? 0;
  return q * u;
}

export function totalsFromLines(items: LineItemRow[], gstRate: number) {
  const subtotal = round2(items.reduce((sum, row) => sum + lineAmount(row), 0));
  const gstAmount = round2(subtotal * gstRate);
  const total = round2(subtotal + gstAmount);
  return { subtotal, gstAmount, total };
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}
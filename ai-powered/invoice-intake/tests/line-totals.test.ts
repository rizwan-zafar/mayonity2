import { describe, expect, it } from "vitest";
import { totalsFromLines } from "../src/line-totals";

describe("totalsFromLines", () => {
  it("sums amounts and applies GST", () => {
    const t = totalsFromLines(
      [
        { description: "a", quantity: 2, unit_price: 150, amount: 300 },
        { description: "b", quantity: 1, unit_price: 240, amount: 240 },
      ],
      0.1,
    );
    expect(t.subtotal).toBe(540);
    expect(t.gstAmount).toBe(54);
    expect(t.total).toBe(594);
  });
});
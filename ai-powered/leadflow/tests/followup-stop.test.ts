import { describe, expect, it } from "vitest";
import { followupEligibility } from "../src/followup-rules";

const base = {
  status: "awaiting_customer",
  optedOut: false,
  automationPaused: false,
  lastCustomerAt: new Date("2026-12-01T00:00:00Z"),
  lastOutboundAt: new Date("2026-12-01T01:00:00Z"),
};

describe("follow-up stop conditions", () => {
  it("allows a quiet lead under the attempt limit", () => {
    expect(followupEligibility(base, { attemptNumber: 1, maxAttempts: 2 })).toEqual({ eligible: true });
  });

  it("stops when the customer replied, opted out, or a person took over", () => {
    expect(
      followupEligibility(
        { ...base, lastCustomerAt: new Date("2026-12-01T02:00:00Z") },
        { attemptNumber: 1, maxAttempts: 2 },
      ).eligible,
    ).toBe(false);
    expect(followupEligibility({ ...base, optedOut: true }, { attemptNumber: 1, maxAttempts: 2 }).eligible).toBe(
      false,
    );
    expect(
      followupEligibility({ ...base, automationPaused: true }, { attemptNumber: 1, maxAttempts: 2 }).eligible,
    ).toBe(false);
    expect(
      followupEligibility({ ...base, status: "converted" }, { attemptNumber: 1, maxAttempts: 2 }).eligible,
    ).toBe(false);
    expect(
      followupEligibility({ ...base, status: "needs_human_review" }, { attemptNumber: 1, maxAttempts: 2 })
        .eligible,
    ).toBe(false);
  });

  it("stops after the configured maximum attempts", () => {
    expect(followupEligibility(base, { attemptNumber: 3, maxAttempts: 2 }).eligible).toBe(false);
  });
});

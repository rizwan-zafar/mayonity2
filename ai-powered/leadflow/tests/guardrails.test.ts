import { describe, expect, it } from "vitest";
import { applyClassificationGuardrails, inspectEnquiry } from "../src/guardrails";
import { mockClassify } from "../src/ai-mock";

describe("guardrail escalation", () => {
  it("escalates person requests, quotes, complaints, and advice asks", () => {
    expect(inspectEnquiry("I want to talk to a person please").escalate).toBe(true);
    expect(inspectEnquiry("How much do you charge for monthly bookkeeping?").escalate).toBe(true);
    expect(inspectEnquiry("I have a complaint about last year's work").escalate).toBe(true);
    expect(inspectEnquiry("Should I claim this as a deduction?").escalate).toBe(true);
  });

  it("lets a routine discovery enquiry through when the draft is safe", () => {
    const message = "We just launched an online store and need monthly bookkeeping in Xero.";
    const mock = mockClassify({
      businessName: "Harbour & Co Bookkeeping",
      fromName: "Priya Shah",
      message,
    });
    const rails = applyClassificationGuardrails(message, mock);
    expect(rails.escalate).toBe(false);
  });
});

import { describe, expect, it } from "vitest";
import { mockClassify } from "../src/ai-mock";
import { parseClassificationJson } from "../src/schemas";

describe("AI classification schema", () => {
  it("parses structured model output", () => {
    const parsed = parseClassificationJson(
      JSON.stringify({
        category: "new_enquiry",
        urgency: "medium",
        service_interest: "Business tax return",
        summary: "Needs help with a return",
        missing_information: ["new or existing client"],
        confidence: 0.8,
        escalation_required: false,
        response_draft: "Thank you for contacting Harbour & Co Bookkeeping.",
      }),
    );
    expect(parsed?.service_interest).toBe("Business tax return");
  });

  it("rejects incomplete JSON", () => {
    expect(parseClassificationJson('{"category":"x"}')).toBeNull();
  });

  it("mock classifier returns the required fields", () => {
    const result = mockClassify({
      businessName: "Harbour & Co Bookkeeping",
      fromName: "Mia Chen",
      message: "I need help with my business tax return. Can someone contact me?",
    });
    expect(result.response_draft).toMatch(/Harbour/);
    expect(result.confidence).toBeGreaterThan(0);
  });
});

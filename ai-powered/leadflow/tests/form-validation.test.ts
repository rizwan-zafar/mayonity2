import { describe, expect, it } from "vitest";
import { enquirySchema, inboxSchema } from "../src/schemas";

describe("enquiry form validation", () => {
  it("accepts a complete website enquiry", () => {
    const parsed = enquirySchema.safeParse({
      name: "Jordan Lee",
      email: "jordan.lee@example.com",
      phone: "0412000222",
      message: "I need help with my business tax return.",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects a short message and invalid email", () => {
    expect(
      enquirySchema.safeParse({
        name: "J",
        email: "not-an-email",
        message: "Hi",
      }).success,
    ).toBe(false);
  });
});

describe("simulated inbox validation", () => {
  it("requires sender, subject, and body", () => {
    expect(
      inboxSchema.safeParse({
        fromName: "Sam Ortiz",
        fromEmail: "sam.ortiz@example.com",
        subject: "Please call me",
        body: "I want to talk to a person about switching bookkeepers.",
      }).success,
    ).toBe(true);
    expect(inboxSchema.safeParse({ fromName: "S", fromEmail: "x", subject: "", body: "" }).success).toBe(
      false,
    );
  });
});

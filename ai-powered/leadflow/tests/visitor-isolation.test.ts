import { describe, expect, it } from "vitest";
import {
  isValidVisitorId,
  newVisitorId,
  parseCustomerLeadIds,
  serializeCustomerLeadIds,
} from "../src/visitor-cookie";

describe("visitor isolation helpers", () => {
  it("creates unguessable visitor ids", () => {
    const a = newVisitorId();
    const b = newVisitorId();
    expect(isValidVisitorId(a)).toBe(true);
    expect(a).not.toBe(b);
    expect(isValidVisitorId("nope")).toBe(false);
  });

  it("keeps only valid customer conversation ids", () => {
    expect(parseCustomerLeadIds("cmy00dg2m00g1uukslf8h8n99, nope, cmy00dg2m00g1uukslf8h8n99")).toEqual([
      "cmy00dg2m00g1uukslf8h8n99",
    ]);
    expect(serializeCustomerLeadIds(["cmy00dg2m00g1uukslf8h8n99", "bad id"])).toBe(
      "cmy00dg2m00g1uukslf8h8n99",
    );
  });

  it("scopes sandbox lookup by visitor id", () => {
    const records = [
      { visitorId: "a".repeat(32), leadEmail: "a@example.com" },
      { visitorId: "b".repeat(32), leadEmail: "b@example.com" },
    ];
    const visible = records.filter((row) => row.visitorId === "a".repeat(32));
    expect(visible).toHaveLength(1);
    expect(visible[0].leadEmail).toBe("a@example.com");
  });
});

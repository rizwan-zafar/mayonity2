import { vi } from "vitest";
vi.mock("../src/db", () => ({ intakeDb: {} }));
import { afterEach, describe, expect, it } from "vitest";
import { maxExtractionsPerDay, maxExtractionsPerIpPerHour } from "../src/demo-limits";
import { isSampleFileName, sampleFilePath } from "../src/sample-fixtures";
import { isValidVisitorId, newVisitorId } from "../src/visitor-cookie";

describe("demo limits", () => {
  const prev = { ...process.env };
  afterEach(() => {
    process.env = { ...prev };
  });

  it("daily cap defaults to 50 and reads the env var", () => {
    delete process.env.DEMO_MAX_EXTRACTIONS_PER_DAY;
    expect(maxExtractionsPerDay()).toBe(50);
    process.env.DEMO_MAX_EXTRACTIONS_PER_DAY = "7";
    expect(maxExtractionsPerDay()).toBe(7);
    process.env.DEMO_MAX_EXTRACTIONS_PER_DAY = "junk";
    expect(maxExtractionsPerDay()).toBe(50);
  });

  it("per-IP hourly cap has a default", () => {
    delete process.env.DEMO_MAX_EXTRACTIONS_PER_IP_PER_HOUR;
    expect(maxExtractionsPerIpPerHour()).toBe(10);
  });

  it("only whitelisted sample names can be downloaded", () => {
    expect(isSampleFileName("sample-1-fake-widgets.pdf")).toBe(true);
    expect(sampleFilePath("../../.env")).toBeNull();
    expect(sampleFilePath("sample-1-fake-widgets.pdf/../../x")).toBeNull();
  });

  it("visitor ids are random 32-hex strings", () => {
    const id = newVisitorId();
    expect(isValidVisitorId(id)).toBe(true);
    expect(isValidVisitorId("../etc")).toBe(false);
    expect(newVisitorId()).not.toBe(id);
  });
});

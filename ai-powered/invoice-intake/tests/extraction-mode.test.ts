import { afterEach, describe, expect, it } from "vitest";
import {
  isLiveExtractionConfigured,
  isMockExtraction,
  resolveExtractionProvider,
} from "../src/extraction-mode";

describe("extraction mode", () => {
  const prev = { ...process.env };

  afterEach(() => {
    process.env = { ...prev };
  });

  it("mock only when EXTRACTION_MODE=mock", () => {
    process.env.EXTRACTION_MODE = "mock";
    expect(isMockExtraction()).toBe(true);
    process.env.EXTRACTION_MODE = "live";
    expect(isMockExtraction()).toBe(false);
  });

  it("auto prefers gemini when both keys set", () => {
    process.env.EXTRACTION_MODE = "live";
    process.env.EXTRACTION_PROVIDER = "auto";
    process.env.GEMINI_API_KEY = "g-test";
    process.env.ANTHROPIC_API_KEY = "sk-test";
    process.env.ANTHROPIC_MODEL = "claude-sonnet-4-20250514";
    expect(resolveExtractionProvider()).toBe("gemini");
    expect(isLiveExtractionConfigured()).toBe(true);
  });

  it("anthropic when only anthropic configured", () => {
    process.env.EXTRACTION_MODE = "live";
    process.env.EXTRACTION_PROVIDER = "auto";
    delete process.env.GEMINI_API_KEY;
    process.env.ANTHROPIC_API_KEY = "sk-test";
    process.env.ANTHROPIC_MODEL = "claude-sonnet-4-20250514";
    expect(resolveExtractionProvider()).toBe("anthropic");
  });
});
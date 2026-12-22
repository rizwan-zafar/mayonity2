import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { extractWithGemini } from "../src/extraction-gemini";

describe("extractWithGemini", () => {
  const prevFetch = globalThis.fetch;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(AbortSignal, "timeout").mockImplementation((ms) => {
      const controller = new AbortController();
      setTimeout(() => controller.abort(new DOMException("TimeoutError")), ms);
      return controller.signal;
    });
    process.env.GEMINI_API_KEY = "test-key";
    delete process.env.GEMINI_MODEL;
  });

  afterEach(() => {
    vi.useRealTimers();
    globalThis.fetch = prevFetch;
    vi.restoreAllMocks();
  });

  it("returns failure within the deadline when fetch never resolves", async () => {
    globalThis.fetch = vi.fn((_url, init?: RequestInit) => {
      return new Promise<Response>((_resolve, reject) => {
        const signal = init?.signal;
        if (!signal) return;
        const fail = () => {
          const err = new Error("The operation was aborted");
          err.name = "TimeoutError";
          reject(err);
        };
        if (signal.aborted) {
          fail();
          return;
        }
        signal.addEventListener("abort", fail, { once: true });
      });
    }) as typeof fetch;

    const buffer = Buffer.from("fake-pdf");
    const resultPromise = extractWithGemini({ buffer, mimeType: "application/pdf" });

    const [result] = await Promise.all([
      resultPromise,
      vi.advanceTimersByTimeAsync(40_000),
    ]);

    expect(result).toEqual({
      ok: false,
      error:
        "Gemini is taking too long. Click Re-read from PDF to try again, or enter the invoice manually.",
    });
    expect(globalThis.fetch).toHaveBeenCalled();
  });
});
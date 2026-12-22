import {
  buildExtractionUserPrompt,
  EXTRACTION_SYSTEM_PROMPT,
  parseExtractionJson,
} from "./extraction-prompt";
import type { ExtractionResult } from "./schemas";

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const MODEL_FALLBACKS = ["gemini-3.5-flash-lite"];

const GEMINI_FETCH_TIMEOUT_MS = 40_000;
const EXTRACTION_DEADLINE_MS = 80_000;
const EXTRACTION_DEADLINE_ERROR =
  "Gemini is taking too long. Click Re-read from PDF to try again, or enter the invoice manually.";

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

function modelsToTry(): string[] {
  const configured = process.env.GEMINI_MODEL?.trim();
  const list = configured ? [configured, ...MODEL_FALLBACKS] : MODEL_FALLBACKS;
  return [...new Set(list)];
}

type GeminiResponse = {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
  error?: { message?: string; code?: number; status?: string };
};

type GeminiCallError = Error & {
  modelNotFound?: boolean;
  retryable?: boolean;
  httpStatus?: number;
};

function geminiErrorMessage(json: GeminiResponse, status: number) {
  return json.error?.message || `Gemini API error (${status})`;
}

function isModelNotFound(msg: string) {
  return /not found|no longer available|not supported/i.test(msg);
}

function isRetryableCapacity(msg: string, httpStatus: number) {
  return (
    httpStatus === 429 ||
    httpStatus === 503 ||
    /high demand|overloaded|resource exhausted|try again later|rate limit|unavailable/i.test(msg)
  );
}

async function callGemini(opts: {
  apiKey: string;
  model: string;
  buffer: Buffer;
  mimeType: string;
  extraSystem?: string;
}): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(opts.model)}:generateContent?key=${encodeURIComponent(opts.apiKey)}`;
  const body = {
    systemInstruction: {
      parts: [
        {
          text: opts.extraSystem
            ? `${EXTRACTION_SYSTEM_PROMPT}\n${opts.extraSystem}`
            : EXTRACTION_SYSTEM_PROMPT,
        },
      ],
    },
    contents: [
      {
        role: "user",
        parts: [
          {
            inlineData: {
              mimeType: opts.mimeType,
              data: opts.buffer.toString("base64"),
            },
          },
          { text: buildExtractionUserPrompt() },
        ],
      },
    ],
    generationConfig: {
      temperature: 0,
      maxOutputTokens: 4096,
      responseMimeType: "application/json",
    },
  };

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(GEMINI_FETCH_TIMEOUT_MS),
    });
  } catch (e) {
    const name = e instanceof Error ? e.name : "";
    if (name === "TimeoutError" || name === "AbortError") {
      const err = new Error("Gemini timed out") as GeminiCallError;
      err.retryable = false;
      err.modelNotFound = false;
      throw err;
    }
    throw e;
  }

  const json = (await res.json().catch(() => ({}))) as GeminiResponse;
  if (!res.ok) {
    const msg = geminiErrorMessage(json, res.status);
    const err = new Error(msg) as GeminiCallError;
    err.modelNotFound = isModelNotFound(msg);
    err.retryable = isRetryableCapacity(msg, res.status);
    err.httpStatus = res.status;
    throw err;
  }

  return json.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
}

async function extractOnce(
  apiKey: string,
  model: string,
  opts: { buffer: Buffer; mimeType: string },
): Promise<ExtractionResult> {
  let text = await callGemini({ apiKey, model, ...opts });
  let data = parseExtractionJson(text);
  if (!data) {
    text = await callGemini({
      apiKey,
      model,
      ...opts,
      extraSystem: "Your previous reply was invalid JSON. Reply with valid JSON only.",
    });
    data = parseExtractionJson(text);
  }
  if (!data) {
    const err = new Error("invalid_json") as GeminiCallError;
    throw err;
  }
  return data;
}

export function geminiModelLabel(): string {
  return process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
}

export async function extractWithGemini(opts: {
  buffer: Buffer;
  mimeType: string;
}): Promise<{ ok: true; data: ExtractionResult } | { ok: false; error: string }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return { ok: false, error: "GEMINI_API_KEY is not set." };
  }

  const models = modelsToTry();
  let lastError = "Gemini request failed.";
  let lastRetryable = false;
  const start = Date.now();

  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      if (Date.now() - start > EXTRACTION_DEADLINE_MS) {
        return { ok: false, error: EXTRACTION_DEADLINE_ERROR };
      }
      try {
        const data = await extractOnce(apiKey, model, opts);
        return { ok: true, data };
      } catch (e) {
        const err = e as GeminiCallError;
        lastError = err.message || lastError;
        lastRetryable = Boolean(err.retryable);

        if (lastError === "invalid_json") break;

        if (lastError === "Gemini timed out") {
          return { ok: false, error: EXTRACTION_DEADLINE_ERROR };
        }

        if (err.retryable && attempt < 1) {
          await sleep(800 * (attempt + 1));
          continue;
        }

        if (err.modelNotFound || err.retryable) break;
        return { ok: false, error: lastError };
      }
    }
  }

  if (lastError === "invalid_json") {
    return { ok: false, error: "AI returned invalid JSON. Try Re-read from PDF or enter fields manually." };
  }
  if (/API key not valid|PERMISSION_DENIED|401|403/i.test(lastError)) {
    return {
      ok: false,
      error:
        "Gemini API key rejected. Use a key from Google AI Studio (starts with AIza), not Vertex or OAuth tokens.",
    };
  }
  if (lastRetryable || /high demand/i.test(lastError)) {
    return {
      ok: false,
      error:
        "Gemini free tier is busy right now. Wait about a minute, then click Re-read from PDF — or enter the invoice manually.",
    };
  }
  return { ok: false, error: lastError };
}
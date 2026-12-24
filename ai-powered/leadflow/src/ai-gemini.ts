import { LEADFLOW_SYSTEM_PROMPT, buildClassificationUserPrompt } from "./ai-prompt";
import { parseClassificationJson, type ClassificationResult } from "./schemas";

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const TIMEOUT_MS = 30_000;

type GeminiResponse = {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
  error?: { message?: string };
};

async function callGemini(apiKey: string, model: string, userPrompt: string): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: LEADFLOW_SYSTEM_PROMPT }] },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 2048,
        responseMimeType: "application/json",
      },
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const json = (await res.json().catch(() => ({}))) as GeminiResponse;
  if (!res.ok) {
    throw new Error(json.error?.message || `Gemini API error (${res.status})`);
  }
  return json.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
}

export async function classifyWithGemini(opts: {
  businessName: string;
  knowledge: string;
  channel: string;
  fromName: string;
  fromEmail: string;
  subject?: string | null;
  message: string;
}): Promise<{ ok: true; data: ClassificationResult } | { ok: false; error: string }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return { ok: false, error: "GEMINI_API_KEY is not set." };
  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const prompt = buildClassificationUserPrompt(opts);
  try {
    let text = await callGemini(apiKey, model, prompt);
    let data = parseClassificationJson(text);
    if (!data) {
      text = await callGemini(apiKey, model, `${prompt}\n\nReply with valid JSON only.`);
      data = parseClassificationJson(text);
    }
    if (!data) return { ok: false, error: "AI returned invalid JSON." };
    return { ok: true, data };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Gemini request failed." };
  }
}

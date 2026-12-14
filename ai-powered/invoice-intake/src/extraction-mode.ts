export type ExtractionProvider = "gemini" | "anthropic";

/** True when uploads ignore the PDF and return a fixed demo fixture (CI only). */
export function isMockExtraction(): boolean {
  return (process.env.EXTRACTION_MODE ?? "").trim().toLowerCase() === "mock";
}

function hasGemini() {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

function hasAnthropic() {
  return Boolean(process.env.ANTHROPIC_API_KEY?.trim() && process.env.ANTHROPIC_MODEL?.trim());
}

/** Which backend will run (null = none). Honors EXTRACTION_PROVIDER=auto|gemini|anthropic. */
export function resolveExtractionProvider(): ExtractionProvider | null {
  if (isMockExtraction()) return null;
  const pref = (process.env.EXTRACTION_PROVIDER ?? "auto").trim().toLowerCase();
  if (pref === "gemini") return hasGemini() ? "gemini" : null;
  if (pref === "anthropic") return hasAnthropic() ? "anthropic" : null;
  if (hasGemini()) return "gemini";
  if (hasAnthropic()) return "anthropic";
  return null;
}

export function isLiveExtractionConfigured(): boolean {
  return resolveExtractionProvider() !== null;
}

export function activeExtractionLabel(): string | null {
  const p = resolveExtractionProvider();
  if (!p) return null;
  if (p === "gemini") {
    const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
    return `Google Gemini (${model}, free tier)`;
  }
  const model = process.env.ANTHROPIC_MODEL?.trim() || "claude";
  return `Anthropic (${model})`;
}
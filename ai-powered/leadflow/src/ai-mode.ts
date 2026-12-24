export function isMockAi(): boolean {
  const mode = (process.env.LEADFLOW_AI_MODE ?? "").trim().toLowerCase();
  if (mode === "mock") return true;
  if (mode === "live") return false;
  return !process.env.GEMINI_API_KEY?.trim();
}

export function isLiveAiConfigured(): boolean {
  return !isMockAi() && Boolean(process.env.GEMINI_API_KEY?.trim());
}

export function aiModeLabel(): string {
  if (isMockAi()) return "Mock AI (fixed demo replies)";
  const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
  return `Google Gemini (${model})`;
}

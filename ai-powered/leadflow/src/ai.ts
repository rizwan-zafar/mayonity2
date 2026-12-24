import { classifyWithGemini } from "./ai-gemini";
import { mockClassify } from "./ai-mock";
import { isMockAi } from "./ai-mode";
import { allowLiveAi, LIVE_AI_ACTION } from "./demo-limits";
import { logAudit } from "./audit";
import type { ClassificationResult } from "./schemas";

export async function classifyEnquiry(opts: {
  businessId: string;
  businessName: string;
  knowledge: string;
  channel: string;
  fromName: string;
  fromEmail: string;
  subject?: string | null;
  message: string;
  ip: string;
}): Promise<{ data: ClassificationResult; provider: "mock" | "gemini" }> {
  const fallback = () => ({
    data: mockClassify({
      businessName: opts.businessName,
      fromName: opts.fromName,
      message: opts.message,
    }),
    provider: "mock" as const,
  });

  if (isMockAi()) return fallback();
  if (!(await allowLiveAi(opts.ip))) return fallback();

  const live = await classifyWithGemini(opts);
  if (!live.ok) return fallback();

  await logAudit({
    businessId: opts.businessId,
    action: LIVE_AI_ACTION,
    entityType: "ai",
    detail: "Live classification",
  });
  return { data: live.data, provider: "gemini" };
}

import { leadflowDb } from "./db";
import { rateLimit } from "./rate-limit";

export const LIVE_AI_ACTION = "ai_live";

export function maxAiPerDay(): number {
  const n = Number.parseInt(process.env.LEADFLOW_MAX_AI_PER_DAY ?? "", 10);
  return Number.isFinite(n) && n >= 0 ? n : 80;
}

export function maxAiPerIpPerHour(): number {
  const n = Number.parseInt(process.env.LEADFLOW_MAX_AI_PER_IP_PER_HOUR ?? "", 10);
  return Number.isFinite(n) && n >= 0 ? n : 12;
}

export function clientIp(req: Request): string {
  return (
    req.headers.get("cf-connecting-ip")?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local"
  );
}

export const DEMO_LIMIT_MESSAGE =
  "The live AI limit for this working example has been reached for now. The demo will use a safe mock reply instead.";

export async function allowLiveAi(ip: string): Promise<boolean> {
  const since = new Date(Date.now() - 24 * 3600_000);
  const used = await leadflowDb.auditLog.count({
    where: { action: LIVE_AI_ACTION, createdAt: { gte: since } },
  });
  if (used >= maxAiPerDay()) return false;
  return rateLimit(`ai:${ip}`, maxAiPerIpPerHour(), 3600_000);
}

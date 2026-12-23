import { intakeDb } from "./db";
import { rateLimit } from "./rate-limit";

export const LIVE_EXTRACTION_ACTION = "extraction_live";

export function maxExtractionsPerDay(): number {
  const n = Number.parseInt(process.env.DEMO_MAX_EXTRACTIONS_PER_DAY ?? "", 10);
  return Number.isFinite(n) && n >= 0 ? n : 50;
}

export function maxExtractionsPerIpPerHour(): number {
  const n = Number.parseInt(process.env.DEMO_MAX_EXTRACTIONS_PER_IP_PER_HOUR ?? "", 10);
  return Number.isFinite(n) && n >= 0 ? n : 10;
}

export function clientIp(req: Request): string {
  return (
    req.headers.get("cf-connecting-ip")?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local"
  );
}

export const DEMO_LIMIT_MESSAGE =
  "The live AI limit for this working example has been reached for now. Please try one of the sample invoices instead. They always work.";

/**
 * Decides whether one more live AI extraction is allowed.
 * Daily cap is counted from the audit log (rolling 24 hours, so it survives restarts);
 * the per-IP hourly cap is in memory. Only call this right before a real AI call.
 */
export async function allowLiveExtraction(ip: string): Promise<boolean> {
  const since = new Date(Date.now() - 24 * 3600_000);
  const used = await intakeDb.intakeAuditLog.count({
    where: { action: LIVE_EXTRACTION_ACTION, createdAt: { gte: since } },
  });
  if (used >= maxExtractionsPerDay()) return false;
  return rateLimit(`ai:${ip}`, maxExtractionsPerIpPerHour(), 3600_000);
}

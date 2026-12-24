import { TERMINAL_STATUSES, type LeadStatus } from "./statuses";

export type FollowupLeadState = {
  status: string;
  optedOut: boolean;
  automationPaused: boolean;
  lastCustomerAt: Date | string | null;
  lastOutboundAt: Date | string | null;
};

export type FollowupDecision =
  | { eligible: true }
  | { eligible: false; reason: string };

function asTime(value: Date | string | null): number | null {
  if (!value) return null;
  const t = value instanceof Date ? value.getTime() : new Date(value).getTime();
  return Number.isFinite(t) ? t : null;
}

export function followupEligibility(
  lead: FollowupLeadState,
  opts: { attemptNumber: number; maxAttempts: number },
): FollowupDecision {
  if (lead.optedOut) return { eligible: false, reason: "Lead opted out" };
  if (lead.automationPaused) return { eligible: false, reason: "Automation is paused" };
  if (TERMINAL_STATUSES.includes(lead.status as LeadStatus)) {
    return { eligible: false, reason: `Lead is ${lead.status}` };
  }
  if (lead.status === "needs_human_review") {
    return { eligible: false, reason: "Lead is waiting for a person" };
  }
  const customerAt = asTime(lead.lastCustomerAt);
  const outboundAt = asTime(lead.lastOutboundAt);
  if (customerAt && outboundAt && customerAt > outboundAt) {
    return { eligible: false, reason: "Customer replied after the last outbound message" };
  }
  if (opts.attemptNumber > opts.maxAttempts) {
    return { eligible: false, reason: "Maximum follow-up attempts reached" };
  }
  return { eligible: true };
}

export function nextFollowupAt(from: Date, delayMinutes: number): Date {
  return new Date(from.getTime() + delayMinutes * 60_000);
}

export const LEAD_STATUSES = [
  "new",
  "ai_responded",
  "awaiting_customer",
  "needs_human_review",
  "qualified",
  "converted",
  "lost",
  "closed",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "New",
  ai_responded: "AI Responded",
  awaiting_customer: "Awaiting Customer",
  needs_human_review: "Needs Human Review",
  qualified: "Qualified",
  converted: "Converted",
  lost: "Lost",
  closed: "Closed",
};

export const TERMINAL_STATUSES: LeadStatus[] = ["converted", "lost", "closed"];

export function isLeadStatus(value: string): value is LeadStatus {
  return (LEAD_STATUSES as readonly string[]).includes(value);
}

export function statusLabel(status: string): string {
  return isLeadStatus(status) ? STATUS_LABELS[status] : status;
}

import { inspectEnquiry } from "./guardrails";
import type { ClassificationResult } from "./schemas";

function guessService(message: string): string {
  const t = message.toLowerCase();
  if (/\bbas\b|gst|activity statement/.test(t)) return "BAS and GST";
  if (/payroll|stp|wage/.test(t)) return "Payroll";
  if (/bookkeep|xero|reconcil/.test(t)) return "Bookkeeping";
  if (/tax return|income tax|itr/.test(t)) return "Business tax return";
  if (/smsf|self managed/.test(t)) return "SMSF administration";
  return "General enquiry";
}

export function mockClassify(opts: {
  businessName: string;
  fromName: string;
  message: string;
}): ClassificationResult {
  const service = guessService(opts.message);
  const rails = inspectEnquiry(opts.message);
  const first = opts.fromName.split(" ")[0] || "there";
  const draft = rails.escalate
    ? `Thank you for contacting ${opts.businessName}, ${first}. A team member will review your enquiry and follow up with you. We cannot provide tax, accounting, or legal advice by automated reply.`
    : `Thank you for contacting ${opts.businessName}, ${first}. We would be happy to have our team review your enquiry about ${service.toLowerCase()}. Could you let us know whether you are a new or existing client? A team member will follow up with you.`;

  return {
    category: rails.escalate ? "escalation" : "new_enquiry",
    urgency: rails.reasons.some((r) => /Urgent/i.test(r)) ? "high" : "medium",
    service_interest: service,
    summary: opts.message.slice(0, 180),
    missing_information: rails.escalate ? [] : ["Whether the sender is a new or existing client"],
    confidence: rails.escalate ? 0.62 : 0.86,
    escalation_required: rails.escalate,
    response_draft: draft,
  };
}

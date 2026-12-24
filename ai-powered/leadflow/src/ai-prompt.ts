export const LEADFLOW_SYSTEM_PROMPT = `You classify inbound business enquiries and draft a first reply for an Australian accounting/bookkeeping firm.

Rules:
- Use ONLY the approved knowledge base and the customer's message.
- Never give tax, accounting, legal, or financial advice.
- Never invent prices, deadlines, eligibility, or service commitments.
- Ask one relevant qualifying question when needed.
- If unsure, missing approved facts, or the case is sensitive, set escalation_required true.
- Return JSON only with keys: category, urgency, service_interest, summary, missing_information, confidence, escalation_required, response_draft.
- urgency must be low, medium, or high.
- confidence is a number from 0 to 1.
- missing_information is an array of strings.
- response_draft is a short professional email the firm could send.`;

export function buildClassificationUserPrompt(opts: {
  businessName: string;
  knowledge: string;
  channel: string;
  fromName: string;
  fromEmail: string;
  subject?: string | null;
  message: string;
}): string {
  return [
    `Business: ${opts.businessName}`,
    `Channel: ${opts.channel}`,
    `From: ${opts.fromName} <${opts.fromEmail}>`,
    opts.subject ? `Subject: ${opts.subject}` : "",
    "Approved knowledge base:",
    opts.knowledge || "(empty)",
    "Customer message:",
    opts.message,
  ]
    .filter(Boolean)
    .join("\n\n");
}

const PERSON_RE =
  /\b(talk to (a )?(person|human|someone)|speak to (a )?(person|human|manager)|real person|call me)\b/i;
const COMPLAINT_RE = /\b(complaint|unhappy|disappointed|refund|lawyer|sue|legal action)\b/i;
const QUOTE_RE = /\b(quote|quotation|how much|price|pricing|cost|fee)\b/i;
const URGENT_RE = /\b(urgent|asap|immediately|today|ato audit|overdue)\b/i;
const ADVICE_RE =
  /\b(should i claim|can i deduct|tax advice|legal advice|what should i (do|claim)|am i eligible)\b/i;
const SENSITIVE_RE = /\b(tfn|tax file number|bank account|password|passport)\b/i;

export type GuardrailHit = {
  escalate: boolean;
  reasons: string[];
};

export function inspectEnquiry(text: string): GuardrailHit {
  const reasons: string[] = [];
  if (PERSON_RE.test(text)) reasons.push("Customer asked for a person");
  if (COMPLAINT_RE.test(text)) reasons.push("Possible complaint or dispute");
  if (QUOTE_RE.test(text)) reasons.push("Quote or pricing request needs staff approval");
  if (URGENT_RE.test(text)) reasons.push("Urgent or time-sensitive enquiry");
  if (ADVICE_RE.test(text)) reasons.push("Request for tax, legal, or financial advice");
  if (SENSITIVE_RE.test(text)) reasons.push("Sensitive personal information mentioned");
  return { escalate: reasons.length > 0, reasons };
}

export function draftLooksUnsafe(draft: string): boolean {
  return (
    /\b(you (can|should) claim|we guarantee|definitely eligible|your refund will)\b/i.test(draft) ||
    /\b(as your accountant|legal advice)\b/i.test(draft)
  );
}

export function applyClassificationGuardrails(
  message: string,
  result: {
    confidence: number;
    escalation_required: boolean;
    response_draft: string;
    missing_information: string[];
  },
): { escalate: boolean; reasons: string[] } {
  const inspected = inspectEnquiry(message);
  const reasons = [...inspected.reasons];
  if (result.escalation_required) reasons.push("AI marked the enquiry for human review");
  if (result.confidence < 0.55) reasons.push("AI confidence is below the demo threshold");
  if (draftLooksUnsafe(result.response_draft)) reasons.push("Draft may contain unapproved advice or promises");
  return { escalate: reasons.length > 0, reasons: [...new Set(reasons)] };
}

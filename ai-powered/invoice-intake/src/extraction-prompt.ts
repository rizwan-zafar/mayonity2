import { extractionSchema, type ExtractionResult } from "./schemas";

export const EXTRACTION_SYSTEM_PROMPT = `You extract data from the attached invoice document only. Return JSON only, no markdown.
Rules:
- Copy supplier/vendor details from whoever ISSUED the invoice (letterhead, "from", remittance), not the customer "bill to" / "sold to" block.
- Copy invoice number, dates, line items, and totals exactly as printed on THIS document.
- Use null if a field is missing or illegible; never invent values from examples or memory.
- Dates: output YYYY-MM-DD (convert from DD/MM/YYYY on the page).
- Amounts: JSON numbers, not strings. Currency default AUD if not stated.
- Line items: one row per printed line; quantity × unit price should match line amount when both are shown.
- Australian context: GST often 10%; ABN is 11 digits (may include spaces on the PDF — digits only in output).`;

export function buildExtractionUserPrompt() {
  return `Extract fields into this exact JSON shape:
{
  "supplier_name": string|null,
  "supplier_abn": string|null,
  "invoice_number": string|null,
  "invoice_date": string|null,
  "due_date": string|null,
  "currency": string|null,
  "line_items": [{"description":string|null,"quantity":number|null,"unit_price":number|null,"amount":number|null}],
  "subtotal": number|null,
  "gst_amount": number|null,
  "total": number|null,
  "notes": string|null,
  "field_confidence": { "field_name": 0.0 to 1.0 }
}`;
}

export function parseExtractionJson(text: string): ExtractionResult | null {
  const trimmed = text.trim();
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start === -1 || end === -1) return null;
  try {
    const parsed = JSON.parse(trimmed.slice(start, end + 1));
    const result = extractionSchema.safeParse(parsed);
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}
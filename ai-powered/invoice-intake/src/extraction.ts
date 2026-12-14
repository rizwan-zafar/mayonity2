import Anthropic from "@anthropic-ai/sdk";
import { extractionSchema, type ExtractionResult } from "./schemas";

const MOCK_FIXTURE: ExtractionResult = {
  supplier_name: "Demo Widgets Pty Ltd",
  supplier_abn: "51824753556",
  invoice_number: "INV-MOCK-001",
  invoice_date: "2025-11-01",
  due_date: "2025-11-30",
  currency: "AUD",
  line_items: [
    {
      description: "Consulting",
      quantity: 2,
      unit_price: 150,
      amount: 300,
    },
  ],
  subtotal: 300,
  gst_amount: 30,
  total: 330,
  notes: null,
  field_confidence: {
    supplier_name: 0.95,
    invoice_number: 0.9,
    invoice_date: 0.88,
    total: 0.92,
  },
};

const SYSTEM_PROMPT = `You extract data from Australian supplier invoices only. Return JSON only, no markdown.
Rules: copy only printed text; use null if missing; never guess; dates YYYY-MM-DD; amounts as numbers not strings.
GST context: Australia 10% GST, ABN is 11 digits, dates may appear DD/MM/YYYY on document but output YYYY-MM-DD.`;

function buildUserPrompt() {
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

function parseJson(text: string): ExtractionResult | null {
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

export async function extractFromDocument(opts: {
  buffer: Buffer;
  mimeType: string;
}): Promise<{ ok: true; data: ExtractionResult } | { ok: false; error: string }> {
  if (process.env.EXTRACTION_MODE === "mock") {
    return { ok: true, data: MOCK_FIXTURE };
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  const model = process.env.ANTHROPIC_MODEL;
  if (!apiKey || !model) {
    return { ok: false, error: "AI extraction is not configured." };
  }

  const client = new Anthropic({ apiKey });
  const b64 = opts.buffer.toString("base64");

  const content: Anthropic.MessageCreateParams["messages"][0]["content"] =
    opts.mimeType === "application/pdf"
      ? [
          {
            type: "document",
            source: { type: "base64", media_type: "application/pdf", data: b64 },
          },
          { type: "text", text: buildUserPrompt() },
        ]
      : [
          {
            type: "image",
            source: {
              type: "base64",
              media_type: opts.mimeType as "image/jpeg" | "image/png",
              data: b64,
            },
          },
          { type: "text", text: buildUserPrompt() },
        ];

  async function callOnce(extra?: string) {
    const res = await client.messages.create({
      model,
      max_tokens: 4096,
      system: extra ? `${SYSTEM_PROMPT}\n${extra}` : SYSTEM_PROMPT,
      messages: [{ role: "user", content }],
    });
    const block = res.content.find((b) => b.type === "text");
    return block?.type === "text" ? block.text : "";
  }

  let text = await callOnce();
  let data = parseJson(text);
  if (!data) {
    text = await callOnce("Your previous reply was invalid JSON. Reply with valid JSON only.");
    data = parseJson(text);
  }
  if (!data) {
    return { ok: false, error: "invalid_json" };
  }
  return { ok: true, data };
}
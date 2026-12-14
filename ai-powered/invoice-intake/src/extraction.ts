import { extractWithAnthropic } from "./extraction-anthropic";
import { extractWithGemini } from "./extraction-gemini";
import { isMockExtraction, resolveExtractionProvider } from "./extraction-mode";
import type { ExtractionResult } from "./schemas";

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

export async function extractFromDocument(opts: {
  buffer: Buffer;
  mimeType: string;
}): Promise<{ ok: true; data: ExtractionResult } | { ok: false; error: string }> {
  if (isMockExtraction()) {
    return { ok: true, data: MOCK_FIXTURE };
  }

  const provider = resolveExtractionProvider();
  if (!provider) {
    return {
      ok: false,
      error:
        "AI extraction is not configured. Add a free GEMINI_API_KEY from Google AI Studio, or ANTHROPIC_API_KEY. Set EXTRACTION_MODE=live.",
    };
  }

  if (provider === "gemini") return extractWithGemini(opts);
  return extractWithAnthropic(opts);
}
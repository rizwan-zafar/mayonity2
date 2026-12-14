import Anthropic from "@anthropic-ai/sdk";
import {
  buildExtractionUserPrompt,
  EXTRACTION_SYSTEM_PROMPT,
  parseExtractionJson,
} from "./extraction-prompt";
import type { ExtractionResult } from "./schemas";

export async function extractWithAnthropic(opts: {
  buffer: Buffer;
  mimeType: string;
}): Promise<{ ok: true; data: ExtractionResult } | { ok: false; error: string }> {
  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  const model = process.env.ANTHROPIC_MODEL?.trim();
  if (!apiKey || !model) {
    return { ok: false, error: "ANTHROPIC_API_KEY and ANTHROPIC_MODEL are not set." };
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
          { type: "text", text: buildExtractionUserPrompt() },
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
          { type: "text", text: buildExtractionUserPrompt() },
        ];

  async function callOnce(extra?: string) {
    const res = await client.messages.create({
      model,
      max_tokens: 4096,
      system: extra ? `${EXTRACTION_SYSTEM_PROMPT}\n${extra}` : EXTRACTION_SYSTEM_PROMPT,
      messages: [{ role: "user", content }],
    });
    const block = res.content.find((b) => b.type === "text");
    return block?.type === "text" ? block.text : "";
  }

  let text = await callOnce();
  let data = parseExtractionJson(text);
  if (!data) {
    text = await callOnce("Your previous reply was invalid JSON. Reply with valid JSON only.");
    data = parseExtractionJson(text);
  }
  if (!data) return { ok: false, error: "invalid_json" };
  return { ok: true, data };
}
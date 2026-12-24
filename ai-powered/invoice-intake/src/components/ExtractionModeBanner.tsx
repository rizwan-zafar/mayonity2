import { isLiveExtractionConfigured, isMockExtraction } from "../extraction-mode";
import { isIntakeAdmin } from "../admin";

/**
 * Setup warnings (mock / missing AI keys) for admins and local dev only — no “success” status strip.
 */
export async function ExtractionModeBanner() {
  if (!(await isIntakeAdmin())) return null;
  if (isMockExtraction()) {
    return (
      <div className="intake-admin-banner intake-note rounded-none border-x-0 border-t-0">
        <strong>Mock mode:</strong> PDFs are not read — every upload shows the same sample fields (
        <code className="text-xs">EXTRACTION_MODE=mock</code>). Set{" "}
        <code className="text-xs">EXTRACTION_MODE=live</code> and a free{" "}
        <code className="text-xs">GEMINI_API_KEY</code> from{" "}
        <a className="underline" href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">
          Google AI Studio
        </a>
        .
      </div>
    );
  }
  if (!isLiveExtractionConfigured()) {
    const geminiSet = Boolean(process.env.GEMINI_API_KEY?.trim());
    const anthropicSet = Boolean(
      process.env.ANTHROPIC_API_KEY?.trim() && process.env.ANTHROPIC_MODEL?.trim(),
    );
    return (
      <div className="intake-admin-banner intake-callout-danger rounded-none border-x-0 border-t-0">
        <strong>AI not configured:</strong> in repo-root <code className="text-xs">.env</code>, set{" "}
        <code className="text-xs">GEMINI_API_KEY=AIza…</code> (from{" "}
        <a className="underline" href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">
          Google AI Studio
        </a>
        ). Keep <code className="text-xs">EXTRACTION_MODE=live</code>
        {!geminiSet && !anthropicSet ? (
          <> — your key lines are still empty.</>
        ) : (
          <> — keys look set; stop and restart <code className="text-xs">npm run dev</code> so Next loads them.</>
        )}
      </div>
    );
  }

  return null;
}
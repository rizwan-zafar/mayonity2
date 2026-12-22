import {
  activeExtractionLabel,
  isLiveExtractionConfigured,
  isMockExtraction,
} from "../extraction-mode";
import { isIntakeAdmin } from "../admin";

/**
 * Technical details (provider/model, setup hints) are shown to admins and in development only,
 * never to public visitors.
 */
export async function ExtractionModeBanner() {
  if (!(await isIntakeAdmin())) return null;
  if (isMockExtraction()) {
    return (
      <div className="border-b border-amber-300 bg-amber-50 px-4 py-2 text-center text-sm text-amber-950">
        <strong>Demo mode:</strong> PDFs are not read — every upload shows the same sample fields (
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
      <div className="border-b border-red-300 bg-red-50 px-4 py-2 text-center text-sm text-red-950">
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
  const label = activeExtractionLabel();
  if (!label) return null;
  return (
    <div className="border-b border-slate-200 bg-slate-50 px-4 py-1.5 text-center text-xs text-slate-600">
      Reading invoices with {label}
    </div>
  );
}
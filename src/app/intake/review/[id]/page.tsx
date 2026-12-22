export const dynamic = "force-dynamic";

import { intakeDb } from "@ai-powered/invoice-intake/db";
import { ReviewClient } from "@ai-powered/invoice-intake/components/ReviewClient";
import { isLiveExtractionConfigured } from "@ai-powered/invoice-intake/extraction-mode";
import { getSettings } from "@ai-powered/invoice-intake/settings";
import { getVisitorId } from "@ai-powered/invoice-intake/visitor";
import { notFound } from "next/navigation";

export default async function ReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sessionId = await getVisitorId();
  const invoice = sessionId
    ? await intakeDb.intakeInvoice.findFirst({ where: { id, sessionId }, include: { file: true } })
    : null;
  if (!invoice || !sessionId) notFound();

  const settings = await getSettings();

  const lastExtractionFail = await intakeDb.intakeAuditLog.findFirst({
    where: { invoiceId: id, action: "extraction_failed" },
    orderBy: { createdAt: "desc" },
  });

  const next = await intakeDb.intakeInvoice.findFirst({
    where: {
      sessionId,
      status: { in: ["in_review", "extraction_failed"] },
      id: { not: id },
    },
    orderBy: { updatedAt: "desc" },
  });

  const serializable = {
    ...invoice,
    invoiceDate: invoice.invoiceDate?.toISOString() ?? null,
    dueDate: invoice.dueDate?.toISOString() ?? null,
    createdAt: invoice.createdAt.toISOString(),
    updatedAt: invoice.updatedAt.toISOString(),
    file: {
      id: invoice.file.id,
      mimeType: invoice.file.mimeType,
      isSample: invoice.file.isSample,
    },
  };

  return (
    <ReviewClient
      invoice={serializable}
      nextId={next?.id ?? null}
      gstRate={settings.gstRate}
      canReExtract={isLiveExtractionConfigured()}
      extractionError={lastExtractionFail?.newValue ?? null}
    />
  );
}
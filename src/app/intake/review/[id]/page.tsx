export const dynamic = "force-dynamic";

import { intakeDb } from "@ai-powered/invoice-intake/db";
import { ReviewClient } from "@ai-powered/invoice-intake/components/ReviewClient";
import { notFound } from "next/navigation";

export default async function ReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const invoice = await intakeDb.intakeInvoice.findUnique({
    where: { id },
    include: { file: true },
  });
  if (!invoice) notFound();

  const next = await intakeDb.intakeInvoice.findFirst({
    where: {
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

  return <ReviewClient invoice={serializable} nextId={next?.id ?? null} />;
}
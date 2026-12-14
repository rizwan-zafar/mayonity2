import Link from "next/link";
import { intakeDb } from "../db";

export async function ApprovedFlash({ justId }: { justId?: string }) {
  if (!justId) return null;
  const inv = await intakeDb.intakeInvoice.findUnique({ where: { id: justId } });
  const label = inv
    ? `${inv.supplierName || "Invoice"}${inv.invoiceNumber ? ` · ${inv.invoiceNumber}` : ""}`
    : "Invoice";

  const next = await intakeDb.intakeInvoice.findFirst({
    where: {
      status: { in: ["in_review", "extraction_failed", "on_hold"] },
      id: { not: justId },
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="intake-callout border border-green-300 bg-green-50 text-green-950">
      <p className="font-medium">{label} approved</p>
      <p className="mt-1 text-sm">
        Use <strong>Export CSV</strong> below when you are ready to import into Xero/MYOB.
      </p>
      <p className="mt-2 flex flex-wrap gap-3 text-sm">
        <Link href={`/intake/review/${justId}`} className="underline">
          Re-open this invoice
        </Link>
        {next ? (
          <Link href={`/intake/review/${next.id}`} className="font-medium underline">
            Review next in queue →
          </Link>
        ) : (
          <Link href="/intake" className="underline">
            Back to queue
          </Link>
        )}
      </p>
    </div>
  );
}
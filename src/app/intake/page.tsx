export const dynamic = "force-dynamic";

import Link from "next/link";
import { intakeDb } from "@ai-powered/invoice-intake/db";
import { UploadPanel } from "@ai-powered/invoice-intake/components/UploadPanel";

export default async function IntakeHomePage() {
  const queue = await intakeDb.intakeInvoice.findMany({
    where: { status: { in: ["in_review", "extraction_failed", "on_hold", "extracting"] } },
    orderBy: { updatedAt: "desc" },
    take: 50,
  });

  return (
    <nav className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <section>
        <h1 className="text-2xl font-semibold text-[#0f1f3d]">Upload invoices</h1>
        <UploadPanel />
      </section>
      <section className="intake-card">
        <h2 className="mb-3 font-semibold">Review queue</h2>
        {!queue.length ? (
          <p className="text-sm text-slate-600">No invoices waiting. Upload a file to get started.</p>
        ) : (
          <ul className="divide-y text-sm">
            {queue.map((inv) => (
              <li key={inv.id} className="flex items-center justify-between py-2">
                <span>
                  {inv.supplierName || "Unknown supplier"} — {inv.invoiceNumber || inv.status}
                </span>
                <Link href={`/intake/review/${inv.id}`} className="text-[#0f1f3d] underline">
                  Review
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </nav>
  );
}
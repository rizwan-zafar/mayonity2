export const dynamic = "force-dynamic";

import Link from "next/link";
import { intakeDb } from "@ai-powered/invoice-intake/db";
import { IntakeFlash } from "@ai-powered/invoice-intake/components/IntakeFlash";
import { DemoBanner } from "@ai-powered/invoice-intake/components/DemoBanner";
import { UploadPanel } from "@ai-powered/invoice-intake/components/UploadPanel";
import { getVisitorId } from "@ai-powered/invoice-intake/visitor";
import { StatusBadge } from "@ai-powered/invoice-intake/components/StatusBadge";

export default async function IntakeHomePage({
  searchParams,
}: {
  searchParams: Promise<{ on_hold?: string; rejected?: string }>;
}) {
  const sp = await searchParams;
  const sessionId = await getVisitorId();
  const queue = !sessionId ? [] : await intakeDb.intakeInvoice.findMany({
    where: { sessionId, status: { in: ["in_review", "extraction_failed", "on_hold", "extracting"] } },
    orderBy: { updatedAt: "desc" },
    take: 50,
  });

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <IntakeFlash onHold={sp.on_hold === "1"} rejected={sp.rejected === "1"} />
      <section className="space-y-2">
        <h1 className="text-2xl font-semibold text-[#0f1f3d]">Supplier invoice intake</h1>
        <p className="text-sm leading-relaxed text-slate-600">
          Drop a PDF or photo. We read the printed fields, run Australian GST checks, and hold everything for your
          approval before any CSV leaves the system.
        </p>
      </section>
      <section className="space-y-3">
        <DemoBanner />
        <UploadPanel />
      </section>
      <section className="intake-card">
        <h2 className="mb-3 font-semibold text-[#0f1f3d]">Review queue</h2>
        {!queue.length ? (
          <p className="text-sm text-slate-600">
            No invoices waiting. Upload a file or try a sample from{" "}
            <Link href="/intake/sample-invoices" className="underline">
              Sample invoices
            </Link>
            .
          </p>
        ) : (
          <ul className="divide-y text-sm">
            {queue.map((inv) => (
              <li key={inv.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div className="space-y-1">
                  <p className="font-medium text-slate-800">
                    {inv.supplierName || "Unknown supplier"}
                    {inv.invoiceNumber ? ` · ${inv.invoiceNumber}` : ""}
                  </p>
                  <StatusBadge status={inv.status} />
                </div>
                <Link
                  href={`/intake/review/${inv.id}`}
                  className="intake-btn intake-accent text-sm no-underline"
                >
                  Review
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
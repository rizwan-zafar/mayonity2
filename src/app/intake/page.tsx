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
    <div className="intake-page max-w-3xl space-y-6">
      <IntakeFlash onHold={sp.on_hold === "1"} rejected={sp.rejected === "1"} />
      <section>
        <p className="intake-kicker">Supplier invoices</p>
        <h1 className="text-3xl font-semibold">Invoice intake</h1>
        <p className="intake-lead">
          Drop a PDF or photo. We read the printed fields, run Australian GST checks, and hold everything for your
          approval before any CSV leaves the system.
        </p>
      </section>
      <section className="space-y-3">
        <DemoBanner />
        <UploadPanel />
      </section>
      <section className="intake-card">
        <h2 className="mb-3 text-xl font-semibold">Review queue</h2>
        {!queue.length ? (
          <p className="text-sm" style={{ color: "var(--intake-muted)" }}>
            No invoices waiting. Upload a file or try a sample from{" "}
            <Link href="/intake/sample-invoices" className="font-medium underline">
              Sample invoices
            </Link>
            .
          </p>
        ) : (
          <ul>
            {queue.map((inv) => (
              <li key={inv.id} className="intake-queue-item">
                <div className="space-y-1">
                  <p className="font-medium" style={{ color: "var(--intake-ink)" }}>
                    {inv.supplierName || "Unknown supplier"}
                    {inv.invoiceNumber ? ` · ${inv.invoiceNumber}` : ""}
                  </p>
                  <StatusBadge status={inv.status} />
                </div>
                <Link href={`/intake/review/${inv.id}`} className="intake-btn intake-accent text-sm">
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

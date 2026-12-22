export const dynamic = "force-dynamic";

import Link from "next/link";
import { intakeDb } from "@ai-powered/invoice-intake/db";
import { getVisitorId } from "@ai-powered/invoice-intake/visitor";
import { ApprovedFlash } from "@ai-powered/invoice-intake/components/ApprovedFlash";
import { ExportButton } from "@ai-powered/invoice-intake/components/ExportButton";

export default async function ApprovedPage({
  searchParams,
}: {
  searchParams: Promise<{ supplier?: string; flagged?: string; just?: string }>;
}) {
  const sp = await searchParams;
  const supplier = sp.supplier?.trim();
  const sessionId = await getVisitorId();
  const invoices = !sessionId ? [] : await intakeDb.intakeInvoice.findMany({
    where: {
      sessionId,
      status: "approved",
      ...(supplier ? { supplierName: { contains: supplier } } : {}),
    },
    orderBy: { invoiceDate: "desc" },
    include: { exports: true },
    take: 100,
  });

  const filtered = sp.flagged === "1"
    ? invoices.filter((inv) => {
        try {
          const flags = JSON.parse(inv.flags || "[]");
          return flags.some((f: { open: boolean }) => f.open);
        } catch {
          return false;
        }
      })
    : invoices;

  return (
    <div className="mx-auto max-w-4xl space-y-4 px-4 py-8">
      <ApprovedFlash justId={sp.just} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Approved</h1>
        <ExportButton label="Export CSV (not yet exported)" />
      </div>
      <form method="get" className="intake-card flex flex-wrap gap-2 text-sm">
        <input name="supplier" placeholder="Filter supplier" defaultValue={supplier} className="rounded border px-2 py-1" />
        <label className="flex items-center gap-1">
          <input type="checkbox" name="flagged" value="1" defaultChecked={sp.flagged === "1"} />
          Flagged only
        </label>
        <button type="submit" className="intake-btn border border-slate-300">
          Filter
        </button>
      </form>
      <ul className="intake-card divide-y text-sm">
        {filtered.map((inv) => (
          <li key={inv.id} className="flex justify-between py-2">
            <span>
              {inv.supplierName} · {inv.invoiceNumber} · ${inv.total?.toFixed(2) ?? "—"}
              {inv.exports.length ? ` · exported ${inv.exports.length}×` : " · not exported"}
            </span>
            <Link href={`/intake/review/${inv.id}`} className="underline">
              Open
            </Link>
          </li>
        ))}
        {!filtered.length ? <li className="py-2 text-slate-600">No approved invoices yet.</li> : null}
      </ul>
    </div>
  );
}
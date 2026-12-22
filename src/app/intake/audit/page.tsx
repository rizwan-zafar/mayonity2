export const dynamic = "force-dynamic";

import Link from "next/link";
import { intakeDb } from "@ai-powered/invoice-intake/db";
import { getVisitorId } from "@ai-powered/invoice-intake/visitor";

export default async function AuditPage() {
  const sessionId = await getVisitorId();
  // Only audit rows that belong to this visitor's own invoices.
  const logs = !sessionId ? [] : await intakeDb.intakeAuditLog.findMany({
    where: { invoice: { sessionId } },
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-semibold">Audit log</h1>
      <p className="mb-4 text-sm text-slate-600">Immutable history. Field names only — not document contents.</p>
      <table className="intake-card w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-2">When</th>
            <th>Action</th>
            <th>Invoice</th>
            <th>Field</th>
            <th>Change</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log.id} className="border-b border-slate-100">
              <td className="py-2 whitespace-nowrap">{log.createdAt.toISOString().slice(0, 19)}</td>
              <td>{log.action}</td>
              <td>
                {log.invoiceId ? (
                  <Link href={`/intake/review/${log.invoiceId}`} className="underline">
                    {log.invoiceId.slice(0, 8)}
                  </Link>
                ) : (
                  "—"
                )}
              </td>
              <td>{log.field ?? "—"}</td>
              <td>
                {log.oldValue ?? "—"} → {log.newValue ?? "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
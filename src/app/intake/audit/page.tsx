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
    <div className="intake-page max-w-4xl">
      <p className="intake-kicker">Activity</p>
      <h1 className="mb-2 text-3xl font-semibold">Audit log</h1>
      <p className="intake-lead mb-5">Immutable history. Field names only — not document contents.</p>
      <div className="intake-table-wrap">
        <table className="intake-table">
          <thead>
            <tr>
              <th>When</th>
              <th>Action</th>
              <th>Invoice</th>
              <th>Field</th>
              <th>Change</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td className="whitespace-nowrap">{log.createdAt.toISOString().slice(0, 19)}</td>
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
    </div>
  );
}

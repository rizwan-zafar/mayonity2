export const dynamic = "force-dynamic";

import { leadflowDb } from "@ai-powered/leadflow/db";
import { requireVisitorBusiness } from "@ai-powered/leadflow/sandbox";

export default async function AuditPage() {
  const ctx = await requireVisitorBusiness();
  const logs = ctx
    ? await leadflowDb.auditLog.findMany({
        where: { businessId: ctx.business.id },
        orderBy: { createdAt: "desc" },
        take: 100,
      })
    : [];

  return (
    <div className="lf-page space-y-5">
      <div>
        <p className="lf-kicker">Activity</p>
        <h1 className="text-3xl">Audit trail</h1>
        <p className="lf-lead mt-2 text-sm">A record of drafts, approvals, follow-ups, and handoffs in this sandbox.</p>
      </div>
      <section className="lf-card overflow-x-auto p-0">
        {!logs.length ? (
          <div className="lf-empty px-4">
            <p>No activity yet. Submit an enquiry to start the trail.</p>
          </div>
        ) : (
          <table className="lf-table">
            <thead>
              <tr>
                <th>When</th>
                <th>Action</th>
                <th>Entity</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className="whitespace-nowrap">{log.createdAt.toISOString().replace("T", " ").slice(0, 19)}</td>
                  <td>
                    <span className="lf-chip">{log.action.replaceAll("_", " ")}</span>
                  </td>
                  <td>
                    {log.entityType}
                    {log.entityId ? ` · ${log.entityId.slice(0, 8)}` : ""}
                  </td>
                  <td>{log.detail || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

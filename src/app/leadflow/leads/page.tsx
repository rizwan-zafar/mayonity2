export const dynamic = "force-dynamic";

import Link from "next/link";
import { leadflowDb } from "@ai-powered/leadflow/db";
import { requireVisitorBusiness } from "@ai-powered/leadflow/sandbox";
import { LeadsFilter } from "@ai-powered/leadflow/components/LeadsFilter";
import { StatusBadge } from "@ai-powered/leadflow/components/StatusBadge";

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; source?: string }>;
}) {
  const sp = await searchParams;
  const ctx = await requireVisitorBusiness();
  const q = sp.q?.trim() || "";
  const status = sp.status?.trim() || "";
  const source = sp.source?.trim() || "";
  const leads = ctx
    ? await leadflowDb.lead.findMany({
        where: {
          businessId: ctx.business.id,
          ...(status ? { status } : {}),
          ...(source ? { source } : {}),
          ...(q
            ? {
                OR: [{ name: { contains: q } }, { email: { contains: q } }, { summary: { contains: q } }],
              }
            : {}),
        },
        orderBy: { updatedAt: "desc" },
        take: 100,
      })
    : [];

  return (
    <div className="lf-page space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="lf-kicker">Pipeline</p>
          <h1 className="text-3xl">Leads</h1>
        </div>
        <Link href="/leadflow" className="lf-btn lf-accent text-sm">
          Open customer view
        </Link>
      </div>
      <LeadsFilter q={q} status={status} source={source} />
      <section className="lf-card">
        {!leads.length ? (
          <div className="lf-empty">
            <p>No leads match this filter.</p>
          </div>
        ) : (
          <ul>
            {leads.map((lead) => (
              <li key={lead.id}>
                <Link href={`/leadflow/leads/${lead.id}`} className="lf-row lf-row-link">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="lf-avatar" aria-hidden="true">
                      {lead.name.slice(0, 1)}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold">{lead.name}</p>
                      <p className="truncate text-sm text-slate-600">
                        {lead.email} · {lead.source}
                        {lead.serviceInterest ? ` · ${lead.serviceInterest}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={lead.status} />
                    <span className="lf-open">Open</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

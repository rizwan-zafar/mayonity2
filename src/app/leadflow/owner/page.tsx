export const dynamic = "force-dynamic";

import Link from "next/link";
import { leadflowDb } from "@ai-powered/leadflow/db";
import { requireVisitorBusiness } from "@ai-powered/leadflow/sandbox";
import { ProcessJobsButton } from "@ai-powered/leadflow/components/ProcessJobsButton";
import { StatusBadge } from "@ai-powered/leadflow/components/StatusBadge";

export default async function LeadflowOwnerHomePage() {
  const ctx = await requireVisitorBusiness();
  if (!ctx) {
    return (
      <div className="lf-page">
        <p>Please reload the page to start the demo sandbox.</p>
      </div>
    );
  }

  const businessId = ctx.business.id;
  const since = new Date(Date.now() - 7 * 24 * 3600_000);
  const [newCount, awaitingResponse, needsHuman, followupsDue, qualified, converted, recent] = await Promise.all([
    leadflowDb.lead.count({ where: { businessId, createdAt: { gte: since } } }),
    leadflowDb.message.count({
      where: { businessId, direction: "outbound", status: "pending_approval" },
    }),
    leadflowDb.lead.count({ where: { businessId, status: "needs_human_review" } }),
    leadflowDb.followup.count({
      where: { businessId, status: "scheduled", scheduledAt: { lte: new Date() } },
    }),
    leadflowDb.lead.count({ where: { businessId, status: "qualified" } }),
    leadflowDb.lead.count({ where: { businessId, status: "converted" } }),
    leadflowDb.lead.findMany({
      where: { businessId },
      orderBy: { updatedAt: "desc" },
      take: 8,
    }),
  ]);

  const cards = [
    { label: "New enquiries", value: newCount, tone: "teal" },
    { label: "Awaiting response", value: awaitingResponse, tone: "amber" },
    { label: "Needs human review", value: needsHuman, tone: "orange" },
    { label: "Follow-ups due", value: followupsDue, tone: "navy" },
    { label: "Qualified", value: qualified, tone: "green" },
    { label: "Converted", value: converted, tone: "sky" },
  ];

  return (
    <div className="lf-page space-y-6">
      <section className="lf-hero">
        <div className="space-y-2">
          <p className="lf-kicker">Owner desk</p>
          <h1 className="text-3xl sm:text-4xl">{ctx.business.name}</h1>
          <p className="lf-lead text-sm sm:text-base">
            Review new enquiries, approve drafts, and keep follow-up moving until a person takes over.
          </p>
        </div>
        <div className="lf-hero-actions">
          <Link href="/leadflow" className="lf-btn lf-ghost text-sm">
            Open customer view
          </Link>
          <ProcessJobsButton />
        </div>
      </section>
      <section className="lf-metrics">
        {cards.map((card) => (
          <div key={card.label} className="lf-metric" data-tone={card.tone}>
            <p>{card.label}</p>
            <p>{card.value}</p>
          </div>
        ))}
      </section>
      <section className="lf-card">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-2xl">Recent leads</h2>
          <Link href="/leadflow/leads" className="lf-open">
            View all
          </Link>
        </div>
        {!recent.length ? (
          <div className="lf-empty">
            <p>No enquiries yet. Switch to Customer and send a website enquiry.</p>
          </div>
        ) : (
          <ul>
            {recent.map((lead) => (
              <li key={lead.id}>
                <Link href={`/leadflow/leads/${lead.id}`} className="lf-row lf-row-link">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="lf-avatar" aria-hidden="true">
                      {lead.name.slice(0, 1)}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold">{lead.name}</p>
                      <p className="truncate text-sm text-slate-600">{lead.summary || lead.email}</p>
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

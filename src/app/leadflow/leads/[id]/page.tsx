export const dynamic = "force-dynamic";

import Link from "next/link";
import { notFound } from "next/navigation";
import { leadflowDb } from "@ai-powered/leadflow/db";
import { requireVisitorBusiness } from "@ai-powered/leadflow/sandbox";
import { getLeadForBusiness } from "@ai-powered/leadflow/lead-service";
import { LeadDetailClient } from "@ai-powered/leadflow/components/LeadDetailClient";

export default async function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ctx = await requireVisitorBusiness();
  if (!ctx) notFound();
  const lead = await getLeadForBusiness(ctx.business.id, id);
  if (!lead) notFound();
  const users = await leadflowDb.user.findMany({
    where: { businessId: ctx.business.id, status: "active" },
    orderBy: { name: "asc" },
  });

  return (
    <div className="lf-page lf-page-narrow space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/leadflow/leads" className="lf-back">
          ← Back to leads
        </Link>
        <Link href={`/leadflow/messages/${lead.id}`} className="lf-open">
          View as customer
        </Link>
      </div>
      <LeadDetailClient
        lead={{
          id: lead.id,
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          source: lead.source,
          status: lead.status,
          notes: lead.notes,
          summary: lead.summary,
          serviceInterest: lead.serviceInterest,
          urgency: lead.urgency,
          optedOut: lead.optedOut,
          automationPaused: lead.automationPaused,
          assignedUserId: lead.assignedUserId,
          messages: lead.messages.map((m) => ({
            id: m.id,
            direction: m.direction,
            content: m.content,
            status: m.status,
            createdAt: m.createdAt.toISOString(),
          })),
        }}
        users={users.map((u) => ({ id: u.id, name: u.name }))}
      />
    </div>
  );
}

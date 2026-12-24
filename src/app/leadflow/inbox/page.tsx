export const dynamic = "force-dynamic";

import { leadflowDb } from "@ai-powered/leadflow/db";
import { requireVisitorBusiness } from "@ai-powered/leadflow/sandbox";
import { InboxClient } from "@ai-powered/leadflow/components/InboxClient";

export default async function InboxPage() {
  const ctx = await requireVisitorBusiness();
  const messages = ctx
    ? await leadflowDb.message.findMany({
        where: { businessId: ctx.business.id },
        include: { lead: { select: { name: true, email: true } } },
        orderBy: { createdAt: "desc" },
        take: 80,
      })
    : [];

  return (
    <div className="lf-page space-y-5">
      <div>
        <p className="lf-kicker">Demo mailbox</p>
        <h1 className="text-3xl">Simulated inbox</h1>
        <p className="lf-lead mt-2 text-sm">
          Send a sample email or write your own. Nothing leaves this sandbox.
        </p>
      </div>
      <InboxClient
        messages={messages.map((m) => ({
          id: m.id,
          leadId: m.leadId,
          direction: m.direction,
          subject: m.subject,
          content: m.content,
          status: m.status,
          createdAt: m.createdAt.toISOString(),
          lead: m.lead,
        }))}
      />
    </div>
  );
}

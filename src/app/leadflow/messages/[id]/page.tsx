export const dynamic = "force-dynamic";

import Link from "next/link";
import { notFound } from "next/navigation";
import { requireVisitorBusiness } from "@ai-powered/leadflow/sandbox";
import { getCustomerThread } from "@ai-powered/leadflow/customer-view";
import { CustomerThreadClient } from "@ai-powered/leadflow/components/CustomerThreadClient";

export default async function CustomerThreadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ctx = await requireVisitorBusiness();
  if (!ctx) notFound();
  const thread = await getCustomerThread(ctx.business.id, id);
  if (!thread) notFound();

  return (
    <div className="lf-page lf-page-narrow space-y-4">
      <Link href="/leadflow/messages" className="lf-back">
        ← Your messages
      </Link>
      <section className="lf-card space-y-2">
        <p className="lf-kicker">Customer view</p>
        <h1 className="text-3xl">Message {ctx.business.name}</h1>
        <p className="text-sm text-slate-600">
          Conversation for {thread.name} · {thread.email}
        </p>
      </section>
      <CustomerThreadClient
        leadId={thread.id}
        firmName={ctx.business.name}
        optedOut={thread.optedOut}
        waitingForReply={thread.waitingForReply}
        messages={thread.messages}
      />
    </div>
  );
}

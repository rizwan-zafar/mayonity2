export const dynamic = "force-dynamic";

import Link from "next/link";
import { requireVisitorBusiness } from "@ai-powered/leadflow/sandbox";
import { getFirmPublicFacts, listCustomerConversations } from "@ai-powered/leadflow/customer-view";
import { EnquireForm } from "@ai-powered/leadflow/components/EnquireForm";

export default async function LeadflowCustomerHomePage() {
  const ctx = await requireVisitorBusiness();
  if (!ctx) {
    return (
      <div className="lf-page">
        <p>Please reload the page to start the demo sandbox.</p>
      </div>
    );
  }

  const [facts, conversations] = await Promise.all([
    getFirmPublicFacts(ctx.business.id),
    listCustomerConversations(ctx.business.id),
  ]);

  return (
    <div className="lf-page space-y-6">
      <section className="lf-hero">
        <div className="space-y-2">
          <p className="lf-kicker">Sydney bookkeeping</p>
          <h1 className="text-3xl sm:text-4xl">{ctx.business.name}</h1>
          <p className="lf-lead text-sm sm:text-base">{facts.profile}</p>
        </div>
      </section>
      <div className="lf-site-hero">
        <EnquireForm firmName={ctx.business.name} />
        <aside className="space-y-4">
          <section className="lf-card space-y-3">
            <p className="lf-kicker">Visit or call</p>
            <div className="lf-fact">
              <p className="font-semibold">Hours</p>
              <p className="text-sm text-slate-600">{facts.hours}</p>
            </div>
            <div className="lf-fact">
              <p className="font-semibold">Location</p>
              <p className="text-sm text-slate-600">{facts.location}</p>
            </div>
            <div className="lf-fact">
              <p className="font-semibold">Contact</p>
              <p className="text-sm text-slate-600">
                {ctx.business.contactEmail || "hello@harbourco.example"}
                {ctx.business.contactPhone ? ` · ${ctx.business.contactPhone}` : ""}
              </p>
            </div>
          </section>
          <section className="lf-card" id="messages">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-2xl">Your messages</h2>
              <Link href="/leadflow/messages" className="lf-open">
                View all
              </Link>
            </div>
            {!conversations.length ? (
              <div className="lf-empty">
                <p>No messages yet. Send an enquiry to start a conversation.</p>
              </div>
            ) : (
              <ul>
                {conversations.slice(0, 5).map((thread) => (
                  <li key={thread.id}>
                    <Link href={`/leadflow/messages/${thread.id}`} className="lf-row lf-row-link">
                      <div className="min-w-0">
                        <p className="font-semibold">{thread.name}</p>
                        <p className="truncate text-sm text-slate-600">{thread.preview}</p>
                      </div>
                      <span className="lf-open">{thread.waiting ? "Waiting" : "Open"}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

export const dynamic = "force-dynamic";

import Link from "next/link";
import { requireVisitorBusiness } from "@ai-powered/leadflow/sandbox";
import { listCustomerConversations } from "@ai-powered/leadflow/customer-view";

export default async function CustomerMessagesPage() {
  const ctx = await requireVisitorBusiness();
  const conversations = ctx ? await listCustomerConversations(ctx.business.id) : [];

  return (
    <div className="lf-page lf-page-narrow space-y-5">
      <div>
        <p className="lf-kicker">Customer view</p>
        <h1 className="text-3xl">Your messages</h1>
        <p className="lf-lead mt-2 text-sm">
          This is what a customer sees after contacting Harbour & Co. Replies appear here after the firm
          sends them.
        </p>
      </div>
      <section className="lf-card">
        {!conversations.length ? (
          <div className="lf-empty">
            <p>No messages yet.</p>
            <Link href="/leadflow" className="lf-btn lf-accent mt-3 text-sm">
              Send an enquiry
            </Link>
          </div>
        ) : (
          <ul>
            {conversations.map((thread) => (
              <li key={thread.id}>
                <Link href={`/leadflow/messages/${thread.id}`} className="lf-row lf-row-link">
                  <div className="min-w-0">
                    <p className="font-semibold">{thread.name}</p>
                    <p className="truncate text-sm text-slate-600">{thread.preview}</p>
                  </div>
                  <span className="lf-open">{thread.waiting ? "Waiting for reply" : "Open"}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

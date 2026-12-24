"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const SAMPLES = [
  {
    fromName: "Jordan Lee",
    fromEmail: "jordan.lee@example.com",
    subject: "Business tax return",
    body: "I need help with my business tax return. Can someone contact me?",
  },
  {
    fromName: "Sam Ortiz",
    fromEmail: "sam.ortiz@example.com",
    subject: "Please call me",
    body: "I want to talk to a person about switching bookkeepers. Please call me.",
  },
  {
    fromName: "Riley Ng",
    fromEmail: "riley.ng@example.com",
    subject: "Quote request",
    body: "How much do you charge for monthly bookkeeping for a cafe?",
  },
];

type Mail = {
  id: string;
  leadId: string;
  direction: string;
  subject: string | null;
  content: string;
  status: string;
  createdAt: string;
  lead: { name: string; email: string };
};

export function InboxClient({ messages }: { messages: Mail[] }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(payload: (typeof SAMPLES)[number]) {
    setBusy(true);
    setError("");
    const res = await fetch("/api/leadflow/inbox", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setError(json.error || "Could not simulate the email.");
      return;
    }
    router.refresh();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    await send({
      fromName: String(form.get("fromName") || ""),
      fromEmail: String(form.get("fromEmail") || ""),
      subject: String(form.get("subject") || ""),
      body: String(form.get("body") || ""),
    });
  }

  return (
    <div className="lf-split">
      <section className="lf-card space-y-3">
        <h2 className="text-2xl">Simulate an inbound email</h2>
        <p className="text-sm text-slate-600">
          This demo mailbox never connects to Gmail or Microsoft. Messages stay inside your sandbox.
        </p>
        <div className="flex flex-wrap gap-2">
          {SAMPLES.map((sample) => (
            <button
              key={sample.subject}
              type="button"
              disabled={busy}
              onClick={() => send(sample)}
              className="lf-btn text-sm"
            >
              {sample.subject}
            </button>
          ))}
        </div>
        <form onSubmit={onSubmit} className="grid gap-3">
          <input name="fromName" required className="lf-input" placeholder="From name" />
          <input name="fromEmail" type="email" required className="lf-input" placeholder="From email" />
          <input name="subject" required className="lf-input" placeholder="Subject" />
          <textarea name="body" required rows={4} className="lf-input" placeholder="Email body" />
          <button type="submit" disabled={busy} className="lf-btn lf-accent">
            Add to inbox
          </button>
        </form>
        {error ? <p className="text-sm text-rose-700">{error}</p> : null}
      </section>
      <section className="lf-card">
        <h2 className="mb-3 text-2xl">Mailbox</h2>
        {!messages.length ? (
          <div className="lf-empty">
            <p>No messages yet. Send a sample email to start the conversation.</p>
          </div>
        ) : (
          <ul className="space-y-3 text-sm">
            {messages.map((m) => (
              <li
                key={m.id}
                className={`lf-message ${m.direction === "inbound" ? "lf-message-inbound" : "lf-message-outbound"}`}
              >
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="lf-chip">{m.direction}</span>
                  <span className="font-semibold">{m.lead.name}</span>
                  <span className="text-slate-500">{m.status.replaceAll("_", " ")}</span>
                </div>
                <p className="font-medium text-slate-700">{m.subject || "(no subject)"}</p>
                <p className="mt-1 whitespace-pre-wrap">{m.content}</p>
                <Link href={`/leadflow/leads/${m.leadId}`} className="lf-open mt-3 inline-flex">
                  Open lead
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

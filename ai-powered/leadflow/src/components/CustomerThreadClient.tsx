"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Message = {
  id: string;
  direction: string;
  content: string;
  createdAt: string;
};

export function CustomerThreadClient({
  leadId,
  firmName,
  optedOut,
  waitingForReply,
  messages,
}: {
  leadId: string;
  firmName: string;
  optedOut: boolean;
  waitingForReply: boolean;
  messages: Message[];
}) {
  const router = useRouter();
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch(`/api/leadflow/messages/${leadId}/reply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: reply }),
    });
    const json = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setError(json.error || "Could not send your reply.");
      return;
    }
    setReply("");
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <section className="lf-card space-y-3">
        <h2 className="text-2xl">Conversation</h2>
        <ul className="space-y-3 text-sm">
          {messages.map((message) => (
            <li
              key={message.id}
              className={`lf-message ${message.direction === "inbound" ? "lf-message-inbound" : "lf-message-outbound"}`}
            >
              <p className="lf-chip">{message.direction === "inbound" ? "You" : firmName}</p>
              <p className="mt-2 whitespace-pre-wrap">{message.content}</p>
            </li>
          ))}
        </ul>
        {waitingForReply ? (
          <p className="lf-wait">{firmName} has your enquiry. A reply will appear here after the firm sends it.</p>
        ) : null}
      </section>
      {optedOut ? (
        <p className="text-sm text-slate-600">This conversation is closed.</p>
      ) : (
        <form onSubmit={onSubmit} className="lf-card space-y-3">
          <label className="lf-label">
            Reply
            <textarea
              className="lf-input mt-1"
              rows={4}
              required
              minLength={8}
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Thanks, I am a new client and I use Xero."
            />
          </label>
          {error ? <p className="text-sm text-rose-700">{error}</p> : null}
          <button type="submit" disabled={busy} className="lf-btn lf-accent">
            {busy ? "Sending…" : "Send reply"}
          </button>
        </form>
      )}
    </div>
  );
}

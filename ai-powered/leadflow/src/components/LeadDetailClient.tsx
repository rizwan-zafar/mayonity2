"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LEAD_STATUSES, STATUS_LABELS } from "../statuses";
import { StatusBadge } from "./StatusBadge";

type Message = {
  id: string;
  direction: string;
  content: string;
  status: string;
  createdAt: string;
};

type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  source: string;
  status: string;
  notes: string | null;
  summary: string | null;
  serviceInterest: string | null;
  urgency: string | null;
  optedOut: boolean;
  automationPaused: boolean;
  assignedUserId: string | null;
  messages: Message[];
};

type User = { id: string; name: string };

export function LeadDetailClient({ lead, users }: { lead: Lead; users: User[] }) {
  const router = useRouter();
  const pending = lead.messages.find((m) => m.direction === "outbound" && m.status === "pending_approval");
  const [draft, setDraft] = useState(pending?.content || "");
  const [notes, setNotes] = useState(lead.notes || "");
  const [status, setStatus] = useState(lead.status);
  const [assignedUserId, setAssignedUserId] = useState(lead.assignedUserId || "");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    setDraft(pending?.content || "");
    setNotes(lead.notes || "");
    setStatus(lead.status);
    setAssignedUserId(lead.assignedUserId || "");
  }, [lead, pending?.content]);

  async function patch(body: Record<string, unknown>) {
    const res = await fetch(`/api/leadflow/leads/${lead.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      setMsg("Could not update the lead.");
      return;
    }
    setMsg("Saved.");
    router.refresh();
  }

  async function approve() {
    if (!pending) return;
    const res = await fetch(`/api/leadflow/leads/${lead.id}/approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messageId: pending.id, content: draft }),
    });
    if (!res.ok) {
      setMsg("Could not approve the draft.");
      return;
    }
    setMsg("Draft recorded in the simulated mailbox.");
    router.refresh();
  }

  async function optOut() {
    const res = await fetch(`/api/leadflow/leads/${lead.id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "optout" }),
    });
    if (!res.ok) {
      setMsg("Could not opt the lead out.");
      return;
    }
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <section className="lf-card space-y-3">
        <p className="lf-kicker">Lead record</p>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="lf-avatar lf-avatar-lg" aria-hidden="true">
              {lead.name.slice(0, 1)}
            </span>
            <div className="min-w-0">
              <h1 className="text-3xl">{lead.name}</h1>
              <p className="text-sm text-slate-600">
                {lead.email}
                {lead.phone ? ` · ${lead.phone}` : ""} · {lead.source}
              </p>
            </div>
          </div>
          <StatusBadge status={lead.status} />
        </div>
        {lead.summary ? <p className="text-sm leading-relaxed">{lead.summary}</p> : null}
        <p className="text-sm text-slate-600">
          {lead.serviceInterest || "Unclassified"} · urgency {lead.urgency || "n/a"}
          {lead.automationPaused ? " · automation paused" : ""}
          {lead.optedOut ? " · opted out" : ""}
        </p>
      </section>

      {pending ? (
        <section className="lf-card space-y-3">
          <p className="lf-kicker">Human approval</p>
          <h2 className="text-2xl">Draft awaiting approval</h2>
          <textarea className="lf-input" rows={6} value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button type="button" onClick={approve} className="lf-btn lf-accent">
            Approve and record send
          </button>
        </section>
      ) : null}

      <section className="lf-card space-y-3">
        <h2 className="text-2xl">Conversation</h2>
        <ul className="space-y-3 text-sm">
          {lead.messages.map((m) => (
            <li
              key={m.id}
              className={`lf-message ${m.direction === "inbound" ? "lf-message-inbound" : "lf-message-outbound"}`}
            >
              <p className="lf-chip">
                {m.direction} · {m.status.replaceAll("_", " ")}
              </p>
              <p className="mt-2 whitespace-pre-wrap">{m.content}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="lf-card grid gap-3 md:grid-cols-2">
        <label className="lf-label">
          Status
          <select className="lf-input mt-1" value={status} onChange={(e) => setStatus(e.target.value)}>
            {LEAD_STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </label>
        <label className="lf-label">
          Assigned to
          <select
            className="lf-input mt-1"
            value={assignedUserId}
            onChange={(e) => setAssignedUserId(e.target.value)}
          >
            <option value="">Unassigned</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </label>
        <label className="lf-label md:col-span-2">
          Internal notes
          <textarea className="lf-input mt-1" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
        </label>
        <div className="flex flex-wrap gap-2 md:col-span-2">
          <button
            type="button"
            className="lf-btn lf-accent"
            onClick={() =>
              patch({
                status,
                notes,
                assignedUserId: assignedUserId || null,
              })
            }
          >
            Save lead
          </button>
          <button
            type="button"
            className="lf-btn"
            onClick={() => patch({ automationPaused: !lead.automationPaused })}
          >
            {lead.automationPaused ? "Resume automation" : "Pause automation"}
          </button>
          <button type="button" className="lf-btn" onClick={optOut}>
            Opt out
          </button>
        </div>
        {msg ? <p className="text-sm text-slate-600 md:col-span-2">{msg}</p> : null}
      </section>
    </div>
  );
}

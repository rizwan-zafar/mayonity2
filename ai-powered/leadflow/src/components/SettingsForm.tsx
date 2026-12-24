"use client";

import { useState } from "react";

type Settings = {
  name: string;
  timezone: string;
  contactEmail: string | null;
  contactPhone: string | null;
  replyMode: string;
  followupDelayMinutes: number;
  followupMaxAttempts: number;
  notifyEmail: string | null;
  consentRequired: boolean;
  retentionDays: number;
};

export function SettingsForm({ initial }: { initial: Settings }) {
  const [form, setForm] = useState(initial);
  const [msg, setMsg] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/leadflow/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        contactEmail: form.contactEmail || null,
        contactPhone: form.contactPhone || null,
        notifyEmail: form.notifyEmail || null,
      }),
    });
    setMsg(res.ok ? "Settings saved." : "Could not save settings.");
  }

  return (
    <form onSubmit={save} className="lf-card space-y-5">
      <div className="space-y-3">
        <p className="lf-section-title">Firm</p>
        <label className="lf-label">
          Firm name
          <input className="lf-input mt-1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label className="lf-label">
          Time zone
          <input
            className="lf-input mt-1"
            value={form.timezone}
            onChange={(e) => setForm({ ...form, timezone: e.target.value })}
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="lf-label">
            Contact email
            <input
              className="lf-input mt-1"
              value={form.contactEmail || ""}
              onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
            />
          </label>
          <label className="lf-label">
            Contact phone
            <input
              className="lf-input mt-1"
              value={form.contactPhone || ""}
              onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
            />
          </label>
        </div>
      </div>
      <div className="space-y-3">
        <p className="lf-section-title">Replies and follow-up</p>
        <label className="lf-label">
          Reply mode
          <select
            className="lf-input mt-1"
            value={form.replyMode}
            onChange={(e) => setForm({ ...form, replyMode: e.target.value })}
          >
            <option value="approval">Human approval before send</option>
            <option value="auto_low_risk">Automatic for low-risk approved cases</option>
          </select>
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="lf-label">
            Follow-up delay (minutes)
            <input
              type="number"
              className="lf-input mt-1"
              value={form.followupDelayMinutes}
              onChange={(e) => setForm({ ...form, followupDelayMinutes: Number(e.target.value) })}
            />
          </label>
          <label className="lf-label">
            Maximum follow-up attempts
            <input
              type="number"
              className="lf-input mt-1"
              value={form.followupMaxAttempts}
              onChange={(e) => setForm({ ...form, followupMaxAttempts: Number(e.target.value) })}
            />
          </label>
        </div>
        <label className="lf-label">
          Notification email
          <input
            className="lf-input mt-1"
            value={form.notifyEmail || ""}
            onChange={(e) => setForm({ ...form, notifyEmail: e.target.value })}
          />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.consentRequired}
            onChange={(e) => setForm({ ...form, consentRequired: e.target.checked })}
          />
          Require consent before follow-ups
        </label>
      </div>
      <p className="text-xs text-slate-500">
        Demo retention is {form.retentionDays} days. Each browser keeps its own sandbox. This working example does not
        send real email.
      </p>
      <button type="submit" className="lf-btn lf-accent">
        Save settings
      </button>
      {msg ? <p className="text-sm text-slate-600">{msg}</p> : null}
    </form>
  );
}

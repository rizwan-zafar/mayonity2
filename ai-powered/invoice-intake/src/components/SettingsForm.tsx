"use client";

import { useState } from "react";

type Settings = {
  defaultAccountCode: string;
  defaultTaxType: string;
  gstRate: number;
  confidenceThreshold: number;
  csvPreset: string;
  csvDateFormat: string;
  retentionDays: number;
};

export function SettingsForm({ initial }: { initial: Settings }) {
  const [form, setForm] = useState(initial);
  const [msg, setMsg] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/intake/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) {
      setMsg("Could not save settings.");
      return;
    }
    setMsg("Saved.");
  }

  return (
    <form onSubmit={save} className="intake-card mx-auto max-w-lg space-y-3">
      <p className="intake-kicker">Workspace</p>
      <h1 className="text-2xl font-semibold">Settings</h1>
      <Field label="Default account code" value={form.defaultAccountCode} onChange={(v) => setForm((f) => ({ ...f, defaultAccountCode: v }))} />
      <Field label="Default tax type" value={form.defaultTaxType} onChange={(v) => setForm((f) => ({ ...f, defaultTaxType: v }))} />
      <Field label="GST rate (0.1 = 10%)" value={String(form.gstRate)} onChange={(v) => setForm((f) => ({ ...f, gstRate: Number(v) }))} />
      <Field label="Confidence threshold" value={String(form.confidenceThreshold)} onChange={(v) => setForm((f) => ({ ...f, confidenceThreshold: Number(v) }))} />
      <label className="intake-label">
        CSV preset
        <select
          className="intake-input mt-1"
          value={form.csvPreset}
          onChange={(e) => setForm((f) => ({ ...f, csvPreset: e.target.value }))}
        >
          <option value="generic">Generic bills</option>
          <option value="xero">Xero bills</option>
          <option value="myob">MYOB (TODO)</option>
        </select>
      </label>
      <Field label="CSV date format" value={form.csvDateFormat} onChange={(v) => setForm((f) => ({ ...f, csvDateFormat: v }))} />
      <Field label="Retention (days)" value={String(form.retentionDays)} onChange={(v) => setForm((f) => ({ ...f, retentionDays: Number(v) }))} />
      {msg ? <p className="text-sm">{msg}</p> : null}
      <button type="submit" className="intake-btn intake-accent">
        Save
      </button>
    </form>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="intake-label">
      {label}
      <input className="intake-input mt-1" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

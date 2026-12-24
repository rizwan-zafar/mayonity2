"use client";

import { useState } from "react";

export function ExportButton({ ids, label }: { ids?: string[]; label: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function run(includeExported: boolean) {
    setBusy(true);
    setError("");
    const res = await fetch("/api/intake/export", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids, includeExported }),
    });
    setBusy(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Export failed.");
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "invoices.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" disabled={busy} className="intake-btn intake-accent" onClick={() => run(false)}>
        {busy ? "Exporting…" : label}
      </button>
      <button type="button" disabled={busy} className="intake-btn intake-btn-ghost text-sm" onClick={() => run(true)}>
        Include already exported
      </button>
      {error ? <span className="text-sm" style={{ color: "var(--intake-danger)" }}>{error}</span> : null}
    </div>
  );
}
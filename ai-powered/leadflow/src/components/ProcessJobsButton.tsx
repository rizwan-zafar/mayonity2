"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function ProcessJobsButton() {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function run() {
    setBusy(true);
    setMsg("");
    const res = await fetch("/api/leadflow/jobs", { method: "POST" });
    const json = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setMsg(json.error || "Could not process follow-ups.");
      return;
    }
    const count = Array.isArray(json.results) ? json.results.length : 0;
    setMsg(count ? `Processed ${count} due follow-up${count === 1 ? "" : "s"}.` : "No follow-ups were due.");
    router.refresh();
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={run} disabled={busy} className="lf-btn lf-accent text-sm">
        {busy ? "Processing…" : "Process due follow-ups"}
      </button>
      {msg ? <p className="lf-hero-note text-sm">{msg}</p> : null}
    </div>
  );
}

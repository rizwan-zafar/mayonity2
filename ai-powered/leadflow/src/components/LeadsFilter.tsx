"use client";

import { useRouter } from "next/navigation";
import { LEAD_STATUSES, STATUS_LABELS } from "../statuses";

export function LeadsFilter({
  q,
  status,
  source,
}: {
  q: string;
  status: string;
  source: string;
}) {
  const router = useRouter();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    const nextQ = String(form.get("q") || "");
    const nextStatus = String(form.get("status") || "");
    const nextSource = String(form.get("source") || "");
    if (nextQ) params.set("q", nextQ);
    if (nextStatus) params.set("status", nextStatus);
    if (nextSource) params.set("source", nextSource);
    router.push(`/leadflow/leads?${params.toString()}`);
  }

  return (
    <form onSubmit={onSubmit} className="lf-card lf-filter text-sm">
      <label className="lf-label">
        Search
        <input
          name="q"
          defaultValue={q}
          placeholder="Name, email, or summary"
          className="lf-input mt-1"
        />
      </label>
      <label className="lf-label">
        Status
        <select name="status" defaultValue={status} className="lf-input mt-1">
          <option value="">All statuses</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </label>
      <label className="lf-label">
        Source
        <select name="source" defaultValue={source} className="lf-input mt-1">
          <option value="">All sources</option>
          <option value="website">Website</option>
          <option value="email">Email</option>
        </select>
      </label>
      <button type="submit" className="lf-btn lf-accent">
        Filter
      </button>
    </form>
  );
}

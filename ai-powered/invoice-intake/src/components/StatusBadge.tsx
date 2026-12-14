const LABELS: Record<string, { label: string; className: string }> = {
  extracting: { label: "Reading document…", className: "bg-blue-100 text-blue-900" },
  in_review: { label: "Needs review", className: "bg-amber-100 text-amber-950" },
  extraction_failed: { label: "Enter manually", className: "bg-red-100 text-red-900" },
  on_hold: { label: "On hold", className: "bg-slate-200 text-slate-800" },
  approved: { label: "Approved", className: "bg-green-100 text-green-900" },
  rejected: { label: "Rejected", className: "bg-slate-200 text-slate-600" },
};

export function StatusBadge({ status }: { status: string }) {
  const cfg = LABELS[status] ?? { label: status.replace(/_/g, " "), className: "bg-slate-100 text-slate-700" };
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${cfg.className}`}>
      {cfg.label}
    </span>
  );
}
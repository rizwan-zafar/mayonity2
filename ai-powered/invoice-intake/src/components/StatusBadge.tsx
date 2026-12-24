const LABELS: Record<string, { label: string; className: string }> = {
  extracting: { label: "Reading document…", className: "intake-badge-extracting" },
  in_review: { label: "Needs review", className: "intake-badge-review" },
  extraction_failed: { label: "Enter manually", className: "intake-badge-failed" },
  on_hold: { label: "On hold", className: "intake-badge-hold" },
  approved: { label: "Approved", className: "intake-badge-approved" },
  rejected: { label: "Rejected", className: "intake-badge-rejected" },
};

export function StatusBadge({ status }: { status: string }) {
  const cfg = LABELS[status] ?? { label: status.replace(/_/g, " "), className: "intake-badge-hold" };
  return <span className={`intake-badge ${cfg.className}`}>{cfg.label}</span>;
}

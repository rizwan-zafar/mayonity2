import { statusLabel } from "../statuses";

const TONE: Record<string, string> = {
  new: "bg-slate-100 text-slate-800",
  ai_responded: "bg-sky-100 text-sky-900",
  awaiting_customer: "bg-amber-100 text-amber-900",
  needs_human_review: "bg-orange-100 text-orange-900",
  qualified: "bg-teal-100 text-teal-900",
  converted: "bg-emerald-100 text-emerald-900",
  lost: "bg-rose-100 text-rose-900",
  closed: "bg-slate-200 text-slate-700",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide ${TONE[status] || TONE.new}`}>
      {statusLabel(status)}
    </span>
  );
}

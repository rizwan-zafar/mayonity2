import Link from "next/link";

export function IntakeFlash({
  onHold,
  rejected,
}: {
  onHold?: boolean;
  rejected?: boolean;
}) {
  if (!onHold && !rejected) return null;
  return (
    <div
      className={`intake-callout mx-auto max-w-3xl px-4 ${rejected ? "border border-red-200 bg-red-50 text-red-950" : "border border-slate-300 bg-white text-slate-800"}`}
    >
      {onHold ? (
        <p>
          Invoice placed <strong>on hold</strong>. It remains in the{" "}
          <Link href="/intake" className="underline">
            review queue
          </Link>
          .
        </p>
      ) : null}
      {rejected ? <p>Invoice <strong>rejected</strong> and removed from the queue.</p> : null}
    </div>
  );
}
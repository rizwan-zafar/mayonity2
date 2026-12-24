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
    <div className={`intake-callout ${rejected ? "intake-callout-danger" : "intake-callout-muted"}`}>
      {onHold ? (
        <p>
          Invoice placed <strong>on hold</strong>. It remains in the{" "}
          <Link href="/intake" className="underline">
            review queue
          </Link>
          .
        </p>
      ) : null}
      {rejected ? (
        <p>
          Invoice <strong>rejected</strong> and removed from the queue.
        </p>
      ) : null}
    </div>
  );
}

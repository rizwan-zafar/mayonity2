import Link from "next/link";

export function DemoBanner() {
  return (
    <div role="note" className="intake-note">
      <strong>Working example.</strong> Please use the sample invoices or dummy data. It runs on sample invoices
      only, so please do not upload real invoices.{" "}
      <Link href="/intake/sample-invoices" className="font-semibold underline">
        Get the sample invoices
      </Link>
    </div>
  );
}

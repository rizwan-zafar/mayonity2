import Link from "next/link";

export function DemoBanner() {
  return (
    <div
      role="note"
      className="rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950"
    >
      <strong>Working example.</strong> Please use the sample invoices or dummy data. It runs on sample invoices
      only, so please do not upload real invoices.{" "}
      <Link href="/intake/sample-invoices" className="font-medium underline">
        Get the sample invoices
      </Link>
    </div>
  );
}

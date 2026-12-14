import Link from "next/link";

const samples = [
  { file: "sample-1-fake-widgets.pdf", note: "PDF — valid totals" },
  { file: "sample-2-ocean-stationery.pdf", note: "PDF" },
  { file: "sample-3-bad-totals.pdf", note: "PDF — wrong totals (flags)" },
  { file: "sample-4-catering.png", note: "Image (phone-style)" },
  { file: "sample-5-cleaning.png", note: "Image" },
  { file: "sample-6-consulting.pdf", note: "PDF" },
];

export default function SampleInvoicesPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <p className="mb-3 rounded-md bg-amber-100 px-3 py-2 text-sm font-medium text-amber-950">
        Demo data — fictional suppliers and ABNs for demos only.
      </p>
      <h1 className="text-2xl font-semibold">Sample invoices</h1>
      <p className="mt-2 text-sm text-slate-600">
        After seeding, upload these from the queue page or copy from{" "}
        <code className="text-xs">ai-powered/invoice-intake/sample-invoices/</code>.
      </p>
      <ul className="intake-card mt-4 list-inside list-disc text-sm">
        {samples.map((s) => (
          <li key={s.file}>
            {s.file} — {s.note}
          </li>
        ))}
      </ul>
      <Link href="/intake" className="mt-4 inline-block text-sm underline">
        Back to queue
      </Link>
    </div>
  );
}
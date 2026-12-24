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
    <div className="intake-page max-w-2xl">
      <p className="intake-note mb-4 text-sm font-medium">
        Sample data: fictional suppliers and ABNs for the working example only.
      </p>
      <p className="intake-kicker">Try the workflow</p>
      <h1 className="text-3xl font-semibold">Sample invoices</h1>
      <p className="intake-lead">
        Download a sample, then upload it on the queue page. Samples are read instantly with fixed fictional data.
      </p>
      <ul className="intake-card mt-5 text-sm">
        {samples.map((s) => (
          <li key={s.file} className="intake-queue-item">
            <span>
              <a href={`/api/intake/samples/${s.file}`} className="font-medium underline" download>
                {s.file}
              </a>
              <span style={{ color: "var(--intake-muted)" }}> — {s.note}</span>
            </span>
            <a href={`/api/intake/samples/${s.file}`} className="intake-btn intake-btn-ghost text-sm" download>
              Download
            </a>
          </li>
        ))}
      </ul>
      <Link href="/intake" className="mt-5 inline-block text-sm font-medium underline">
        Back to queue
      </Link>
    </div>
  );
}

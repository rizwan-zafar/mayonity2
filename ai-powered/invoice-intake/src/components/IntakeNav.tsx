import Link from "next/link";

const links = [
  { href: "/intake", label: "Queue" },
  { href: "/intake/approved", label: "Approved" },
  { href: "/intake/audit", label: "Audit" },
  { href: "/intake/settings", label: "Settings" },
  { href: "/intake/sample-invoices", label: "Samples" },
];

export function IntakeNav() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div>
          <p className="text-lg font-semibold text-[#0f1f3d]">Invoice Intake</p>
          <p className="text-xs text-slate-500">by Mayonity</p>
        </div>
        <nav className="flex flex-wrap gap-2 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-2 py-1 text-[#0f1f3d] hover:bg-slate-100"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
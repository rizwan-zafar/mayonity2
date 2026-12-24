"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/intake", label: "Queue" },
  { href: "/intake/approved", label: "Approved" },
  { href: "/intake/audit", label: "Audit" },
  { href: "/intake/settings", label: "Settings" },
  { href: "/intake/sample-invoices", label: "Samples" },
];

function isActive(pathname: string, href: string) {
  if (href === "/intake") {
    return pathname === "/intake" || pathname.startsWith("/intake/review");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function IntakeNav() {
  const pathname = usePathname();

  return (
    <header className="intake-topbar">
      <div className="intake-topbar-inner">
        <Link href="/intake" className="intake-brand-lockup">
          <span className="intake-brand-mark" aria-hidden="true">
            Ii
          </span>
          <span>
            <span className="intake-brand-name">Invoice Intake</span>
            <span className="intake-brand-sub">Mayonity · Australian GST</span>
          </span>
        </Link>
        <nav className="intake-nav" aria-label="Invoice Intake">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="intake-nav-link"
              data-active={isActive(pathname, l.href) ? "true" : "false"}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

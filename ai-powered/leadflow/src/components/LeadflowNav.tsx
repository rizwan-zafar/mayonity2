"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isCustomerPath } from "../roles";

const customerLinks = [
  { href: "/leadflow", label: "Contact", exact: true },
  { href: "/leadflow/messages", label: "Your messages" },
];

const ownerLinks = [
  { href: "/leadflow/owner", label: "Overview", exact: true },
  { href: "/leadflow/leads", label: "Leads" },
  { href: "/leadflow/inbox", label: "Inbox" },
  { href: "/leadflow/knowledge", label: "Knowledge" },
  { href: "/leadflow/settings", label: "Settings" },
  { href: "/leadflow/audit", label: "Audit" },
];

export function LeadflowNav() {
  const pathname = usePathname() || "";
  const customer = isCustomerPath(pathname);
  const links = customer ? customerLinks : ownerLinks;

  return (
    <div className="lf-topbar">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
        <Link href={customer ? "/leadflow" : "/leadflow/owner"} className="flex items-center gap-3">
          <span className="lf-brand-mark" aria-hidden="true">
            H
          </span>
          <span className="lf-brand-copy">
            <span className="block text-base font-semibold tracking-tight text-white">
              {customer ? "Harbour & Co" : "LeadFlow AI"}
            </span>
            <span className="block text-xs text-white/65">
              {customer ? "Customer view · Bookkeeping" : "Owner desk · Mayonity demo"}
            </span>
          </span>
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <nav className="lf-nav" aria-label={customer ? "Customer" : "Owner"}>
            {links.map((link) => {
              const active = link.exact ? pathname === link.href : pathname.startsWith(link.href);
              return (
                <Link key={link.href} href={link.href} data-active={active} className="lf-nav-link">
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="lf-role-switch" role="group" aria-label="Demo view">
            <Link href="/leadflow" data-active={customer} className="lf-role-btn">
              Customer
            </Link>
            <Link href="/leadflow/owner" data-active={!customer} className="lf-role-btn">
              Owner
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isCustomerPath } from "../roles";

export function DemoBanner({ aiLabel }: { aiLabel: string }) {
  const pathname = usePathname() || "";
  const customer = isCustomerPath(pathname);

  return (
    <div role="note" className="lf-banner px-5 py-2.5">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
        <p>
          <strong>Working example.</strong>{" "}
          {customer
            ? "You are viewing the Harbour & Co website as a customer. Use dummy details."
            : "You are viewing the Harbour & Co owner desk. Approve drafts here."}{" "}
          Mail stays inside this demo. AI mode: {aiLabel}.
        </p>
        <Link href={customer ? "/leadflow/owner" : "/leadflow"} className="lf-banner-cta">
          {customer ? "Switch to Owner" : "Switch to Customer"}
        </Link>
      </div>
    </div>
  );
}

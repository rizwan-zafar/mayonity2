"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/trackEvent";

export function IntakeDemoLink({ children, className = "" }) {
  return (
    <Link
      href="/intake"
      className={className}
      onClick={() =>
        trackEvent("try_intake_demo", {
          link_text: "Try it yourself",
          page_path: "/workflow-automation",
        })
      }
    >
      {children}
    </Link>
  );
}
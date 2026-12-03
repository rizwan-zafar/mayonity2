"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { shouldLoadAnalytics } from "@/lib/analyticsExclusion";

export function Ga4() {
  const pathname = usePathname();
  const GA_ID = (process.env.NEXT_PUBLIC_GA_ID || "G-5LKZXSQLML").trim();

  if (!GA_ID || !shouldLoadAnalytics(pathname)) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}
import type { ReactNode } from "react";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { DemoBanner } from "@ai-powered/leadflow/components/DemoBanner";
import { DemoFooter } from "@ai-powered/leadflow/components/DemoFooter";
import { LeadflowChrome } from "@ai-powered/leadflow/components/LeadflowChrome";
import { LeadflowNav } from "@ai-powered/leadflow/components/LeadflowNav";
import { aiModeLabel } from "@ai-powered/leadflow/ai-mode";

const leadflowSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-leadflow",
});

const leadflowDisplay = Fraunces({
  subsets: ["latin"],
  variable: "--font-leadflow-display",
});

export const metadata = {
  title: "LeadFlow AI · Mayonity",
  description: "AI-assisted enquiry management and lead follow-up for Australian service firms.",
  robots: { index: false, follow: false },
};

export default function LeadflowLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${leadflowSans.variable} ${leadflowDisplay.variable}`}>
      <LeadflowChrome>
        <DemoBanner aiLabel={aiModeLabel()} />
        <LeadflowNav />
        <div className="pb-12">{children}</div>
        <DemoFooter />
      </LeadflowChrome>
    </div>
  );
}

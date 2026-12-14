import { Source_Sans_3 } from "next/font/google";
import { IntakeChrome } from "@ai-powered/invoice-intake/components/IntakeChrome";
import { IntakeNav } from "@ai-powered/invoice-intake/components/IntakeNav";

const intakeSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-intake",
});

export const metadata = {
  title: "Invoice Intake · Mayonity",
  description: "AI-assisted supplier invoice intake for Australian bookkeepers.",
};

export default function IntakeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={intakeSans.variable}>
      <IntakeChrome>
        <IntakeNav />
        <div className="pb-12">{children}</div>
      </IntakeChrome>
    </div>
  );
}
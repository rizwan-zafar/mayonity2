import Link from "next/link";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { IntakeDemoLink } from "@/components/marketing/IntakeDemoLink";
import {
  WORKFLOW_AUTOMATION_CONTACT_PATH,
} from "@/lib/workflow-automation-contact";
import {
  JsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  workflowAutomationServiceJsonLd,
} from "@/lib/seo";
import { shareImagesMeta } from "@/lib/seo-meta";
import { siteUrl } from "@/lib/utils";

export const revalidate = 86400;

const PAGE_TITLE = "Workflow Automation for Small Business | Mayonity";
const META_DESCRIPTION =
  "Automate one repetitive task in your business. Mayonity builds fixed-price workflow automations for small businesses in Singapore, Malaysia and Australia.";

const TASKS = [
  {
    title: "Invoice and document intake",
    text: (
      <>
        Files that arrive by email or upload are sorted, the key details are captured, and the right
        person is asked to review them.{" "}
        <Link href="/intake" className="text-accent hover:text-white">
          See the Invoice Intake demo
        </Link>
        .
      </>
    ),
  },
  {
    title: "Enquiry handling",
    text: "Website and email enquiries land in one place, get an acknowledgement, and go to the right person.",
  },
  {
    title: "Monthly reporting",
    text: "Figures from the tools you already use are pulled into a report that is ready on the same day each month.",
  },
];

const PROJECT_STEPS = [
  "A 30-minute call to choose one task.",
  "A fixed quote with clear milestones.",
  "We build it, typically in 2-3 weeks, and you review it as it takes shape.",
  "Launch and handover. 30 days of fixes are included, and monthly support is optional.",
];

const GOOD_TO_KNOW = [
  "We keep the scope small on purpose: one task done properly beats ten half-done.",
  "You own the automation and the documentation we deliver.",
  "Where a task involves personal data, we can build with restricted access and activity logs. We do not give legal or tax advice.",
  "Mayonity is a small remote team working with clients in Singapore, Malaysia and Australia.",
];

const FAQS = [
  {
    question: "What is workflow automation?",
    answer:
      "It means a repeated task, such as entering invoice details or sending a monthly report, is done by software following your rules, with a person checking the parts that need judgement.",
  },
  {
    question: "What does it cost?",
    answer:
      "Every project is quoted at a fixed price after a 30-minute call, so you know the cost before we start.",
  },
  {
    question: "How long does it take?",
    answer:
      "Typically 2-3 weeks for one task. It depends on the task and how quickly we get examples and feedback, so it is an estimate, not a guarantee.",
  },
  {
    question: "Which tools do you work with?",
    answer:
      "The tools you already use, such as email, spreadsheets and your accounting or customer software. On the call we confirm what is possible for your setup.",
  },
  {
    question: "Can you connect to Xero or MYOB?",
    answer:
      "It depends on the tool and the task. Our demo exports a CSV that you import yourself. If a live connection is worth it for your task, we will say so on the call and quote it separately.",
  },
  {
    question: "Who owns the automation?",
    answer:
      "You do. We hand over the automation and the documentation once the project is paid.",
  },
  {
    question: "What if something breaks or needs changing?",
    answer:
      "30 days of fixes are included after launch. After that, optional monthly support is available.",
  },
];

const images = shareImagesMeta();

export const metadata = {
  title: { absolute: PAGE_TITLE },
  description: META_DESCRIPTION,
  alternates: { canonical: "/workflow-automation" },
  robots: { index: true, follow: true },
  openGraph: {
    title: PAGE_TITLE,
    description: META_DESCRIPTION,
    url: siteUrl("/workflow-automation"),
    ...images.openGraph,
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: META_DESCRIPTION,
    ...images.twitter,
  },
};

export default function WorkflowAutomationPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Workflow automation", path: "/workflow-automation" },
        ])}
      />
      <JsonLd data={workflowAutomationServiceJsonLd(META_DESCRIPTION)} />
      <JsonLd data={faqPageJsonLd(FAQS)} />

      <section className="relative overflow-hidden px-5 pb-12 pt-32 md:px-8 md:pt-40">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
        <div className="relative mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan">Services / Workflow</p>
          <h1 className="display mt-4 max-w-5xl text-[clamp(2.4rem,6vw,4.5rem)]">
            Workflow automation for small business: start with one task
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white">Fixed price. Typically live in 2-3 weeks.</p>
          <p className="mt-6 max-w-2xl body-copy">
            Most small businesses do not need a big system. They need one repetitive job to stop eating
            the week: keying in supplier bills, sorting enquiries, rebuilding the same report every
            month. Mayonity is a small remote team that builds that one automation, hands it over, and
            stays available if something needs fixing. We work with businesses in Singapore, Malaysia and
            Australia.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <MagneticButton href={WORKFLOW_AUTOMATION_CONTACT_PATH}>Discuss Your Project</MagneticButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <h2 className="display text-4xl md:text-5xl">Tasks we can automate</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {TASKS.map((item) => (
            <article key={item.title} className="glass rounded-[1.6rem] p-7">
              <h3 className="display text-2xl">{item.title}</h3>
              <p className="mt-3 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-2xl body-copy">
          Something else that repeats every week or month? Tell us on the call. If it is not a good fit
          for automation, we will say so.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <div className="glass rounded-[1.8rem] p-8 md:p-12">
          <h2 className="display text-4xl md:text-5xl">See a working example</h2>
          <p className="mt-5 max-w-2xl body-copy">
            Invoice Intake is a demo of what one automated task looks like. Upload a sample supplier
            invoice. It reads the printed fields, runs Australian GST and ABN checks, flags anything
            that does not add up in plain English, and waits for a person to approve before it exports
            a CSV for Xero or a spreadsheet.
          </p>
          <p className="mt-4 max-w-2xl text-muted">
            It is a demo with sample data. It exports a file for you to import and does not sync live
            with Xero or MYOB.
          </p>
          {/* TODO: Add invoice-intake-demo-review-screen.webp — alt: "Invoice Intake demo review screen showing the extracted supplier and GST total and a flag where the totals do not match" */}
          <IntakeDemoLink className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-accent hover:text-black">
            Try the demo
          </IntakeDemoLink>
          <p className="mt-4 text-sm text-muted">
            Please use the sample invoices. Do not upload real client documents.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <h2 className="display text-4xl md:text-5xl">How a fixed-price automation project works</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PROJECT_STEPS.map((step, index) => (
            <li key={step} className="rounded-[1.5rem] border border-white/10 p-6">
              <p className="font-mono text-xs text-cyan">0{index + 1}</p>
              <p className="mt-3 text-sm text-muted">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <div className="glass rounded-[1.8rem] p-8 md:p-12">
          <h2 className="display text-4xl md:text-5xl">Is this a good fit?</h2>
          <p className="mt-6 max-w-2xl text-muted">
            <span className="text-white">Good fit: </span>
            one clear task that is done by hand today, follows the same steps most of the time, and
            someone on your side can tell us what &quot;correct&quot; looks like.
          </p>
          <p className="mt-4 max-w-2xl text-muted">
            <span className="text-white">Not a fit: </span>
            replacing your whole accounting or ERP system, tasks that change every time, or work that
            needs legal or tax judgement.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <h2 className="display text-4xl md:text-5xl">What we need from you</h2>
        <p className="mt-5 max-w-2xl body-copy">
          A handful of real examples of the task (with private details removed if you prefer), one
          person for a short check-in each week, and access only to the tools the automation touches.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <h2 className="display text-4xl md:text-5xl">Good to know</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {GOOD_TO_KNOW.map((item) => (
            <li key={item} className="rounded-2xl border border-white/10 px-5 py-4 text-muted">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-sm text-muted">
          Need a broader software project instead? See{" "}
          <Link href="/services/web-development" className="text-white hover:text-accent">
            custom web applications
          </Link>
          . For{" "}
          <Link href="/blog/website-maintenance-cost" className="text-white hover:text-accent">
            ongoing costs after launch
          </Link>
          , our maintenance cost guide explains what to plan for.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <h2 className="display text-4xl">FAQ</h2>
        <div className="mt-8 grid gap-4">
          {FAQS.map((item) => (
            <article key={item.question} className="rounded-[1.4rem] border border-white/10 px-6 py-5">
              <h3 className="display text-2xl">{item.question}</h3>
              <p className="mt-3 text-muted">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 py-24 md:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 px-8 py-16 md:px-16">
          <div className="aurora pointer-events-none absolute -right-20 -top-20 h-72 w-72 opacity-70 blur-2xl" />
          <div className="relative">
            <h2 className="display section-title max-w-3xl">
              Pick the one task that costs you the most time.
            </h2>
            <Link
              href={WORKFLOW_AUTOMATION_CONTACT_PATH}
              className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-medium text-black"
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
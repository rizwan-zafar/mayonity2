import Link from "next/link";
import { PageHero } from "@/components/ui/Section";
import { getActiveServices } from "@/lib/data";
import { COST_GUIDE_LINKS } from "@/lib/cost-guide-links";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { buildStaticPageMetadata } from "@/lib/seo-meta";

export const revalidate = 86400;

export const metadata = buildStaticPageMetadata({
  title: "Custom Software, Web and App Development Services",
  description:
    "Custom software, websites, mobile apps, online stores and UI/UX design for startups and small businesses. One team from design to launch, with support after.",
  canonical: "/services",
});

export default async function ServicesPage() {
  const services = await getActiveServices();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <PageHero
        eyebrow="Services"
        title="The work we take seriously."
        copy="Nine practices, one studio. Design, engineering, commerce, mobile and counsel — composed as a single way of working."
      />
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="grid gap-4">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group grid gap-3 rounded-[1.5rem] border border-white/10 px-6 py-7 transition hover:border-accent/40 md:grid-cols-[80px_1fr_auto]"
            >
              <span className="font-mono text-sm text-cyan">{service.number}</span>
              <div>
                <h2 className="display text-3xl md:text-5xl">{service.name}</h2>
                <p className="mt-2 max-w-2xl text-sm text-muted">{service.shortDesc}</p>
              </div>
              <span className="self-center text-sm text-accent">Open →</span>
            </Link>
          ))}
        </div>
        <div className="mt-12 rounded-[1.5rem] border border-white/10 px-6 py-7">
          <h2 className="display text-2xl md:text-3xl">Workflow automation</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Fixed-price automations for one repetitive task. See how we scope a project and try the
            Invoice Intake working example.
          </p>
          <Link href="/workflow-automation" className="mt-4 inline-flex text-sm text-accent">
            Workflow automation for small business →
          </Link>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Cost guides</p>
          <ul className="mt-4 grid gap-2 text-sm text-muted">
            {COST_GUIDE_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { GhostButton, MagneticButton } from "@/components/ui/MagneticButton";
import { parseJson } from "@/lib/utils";
import { SiteImage } from "@/components/ui/SiteImage";
import { JsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import {
  resolveWebDevelopmentFaqs,
  resolveWebDevelopmentPageContent,
} from "@/lib/web-development-page-content";

export function WebDevelopmentPage({ service, projects: projectsProp }) {
  const content = resolveWebDevelopmentPageContent(service);
  const faqs = resolveWebDevelopmentFaqs(service);
  const projects = projectsProp ?? service.portfolios ?? [];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Custom Web Applications", path: "/services/web-development" },
        ])}
      />
      <JsonLd data={faqPageJsonLd(faqs)} />

      <section className="relative overflow-hidden px-5 pb-12 pt-32 md:px-8 md:pt-40">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
        <div className="relative mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan">
            {service.number} / Service
          </p>
          <h1 className="display mt-4 max-w-5xl text-[clamp(2.8rem,7vw,6rem)]">{content.heroText}</h1>
          <p className="mt-6 max-w-2xl body-copy">{content.introLine}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <MagneticButton href="/contact">Discuss Your Project</MagneticButton>
            <GhostButton href="/portfolio">View Our Work</GhostButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <h2 className="display text-4xl md:text-5xl">{content.cardsHeading}</h2>
        <p className="mt-5 max-w-2xl body-copy">{content.cardsIntro}</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {content.cards.map((item) => (
            <article key={item.title} className="glass rounded-[1.6rem] p-7">
              <h3 className="display text-2xl">{item.title}</h3>
              <p className="mt-3 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <h2 className="display text-4xl md:text-5xl">{content.outgrowHeading}</h2>
        <p className="mt-5 max-w-2xl body-copy">{content.outgrowText}</p>
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {content.outgrowBullets.map((item) => (
            <li key={item} className="rounded-2xl border border-white/10 px-5 py-4 text-muted">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-white">{content.outgrowClosing}</p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <h2 className="display text-4xl md:text-5xl">{content.stepsHeading}</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {content.steps.map((item, index) => (
            <article key={item.title} className="rounded-[1.5rem] border border-white/10 p-6">
              <p className="font-mono text-xs text-cyan">0{index + 1}</p>
              <h3 className="display mt-3 text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <div className="glass rounded-[1.8rem] p-8 md:p-12">
          <h2 className="display text-4xl md:text-5xl">{content.offShelfHeading}</h2>
          <p className="mt-5 max-w-2xl body-copy">{content.offShelfText}</p>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {content.offShelfBullets.map((item) => (
              <li key={item} className="text-muted">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-white">{content.offShelfClosing}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <h2 className="display text-4xl">Built With Modern Web Technology</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {content.technologies.map((item) => (
            <span key={item} className="rounded-full border border-white/10 px-4 py-2 text-sm">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <h2 className="display text-4xl">Capabilities We Can Build Into Your Application</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {content.capabilities.map((item) => (
            <span key={item} className="rounded-full bg-white/5 px-4 py-2 text-sm text-muted">
              {item}
            </span>
          ))}
        </div>
      </section>

      {projects.length ? (
        <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
          <h2 className="display text-4xl">A Look at What We&apos;ve Built</h2>
          <div className="mt-8 grid gap-6">
            {projects.map((project) => {
              const features = parseJson(project.features, []);
              const techs = parseJson(project.technologies, []);
              return (
                <article key={project.slug} className="overflow-hidden rounded-[1.6rem] border border-white/10 md:grid md:grid-cols-[0.9fr_1.1fr]">
                  <Link href={`/portfolio/${project.slug}`} className="relative block h-full min-h-48 overflow-hidden bg-white/5">
                    <SiteImage
                      src={project.image}
                      alt={`${project.name} project preview`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 45vw"
                    />
                  </Link>
                  <div className="p-6 md:p-8">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{project.category}</p>
                    <h3 className="display mt-2 text-3xl">{project.name}</h3>
                    <p className="mt-3 text-muted">{project.shortDesc}</p>
                    {project.challenge ? (
                      <p className="mt-5 text-sm text-muted">
                        <span className="text-white">Challenge. </span>
                        {project.challenge}
                      </p>
                    ) : null}
                    {project.solution ? (
                      <p className="mt-3 text-sm text-muted">
                        <span className="text-white">Solution. </span>
                        {project.solution}
                      </p>
                    ) : null}
                    {features.length ? (
                      <p className="mt-3 text-sm text-muted">
                        <span className="text-white">Key capabilities. </span>
                        {features.join(", ")}
                      </p>
                    ) : null}
                    {techs.length ? (
                      <p className="mt-3 text-sm text-muted">
                        <span className="text-white">Technology. </span>
                        {techs.join(", ")}
                      </p>
                    ) : null}
                    <Link href={`/portfolio/${project.slug}`} className="mt-6 inline-flex text-sm text-accent">
                      View case study →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <h2 className="display text-4xl">Built for Businesses With Complex Workflows</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {content.audiences.map((item) => (
            <span key={item} className="rounded-full border border-white/10 px-4 py-2 text-sm text-muted">
              {item}
            </span>
          ))}
        </div>
      </section>

      {content.priceNote ? (
        <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
          <p className="text-sm text-muted">
            {content.priceNote}
            {content.priceLinks.length
              ? content.priceLinks.map((link, index) => (
                  <span key={link.href}>
                    {index === 0 ? " " : ", "}
                    <Link href={link.href} className="text-white hover:text-accent">
                      {link.label}
                    </Link>
                  </span>
                ))
              : null}
          </p>
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <h2 className="display text-4xl">Frequently asked questions</h2>
        <div className="mt-8 grid gap-4">
          {faqs.map((item) => (
            <article key={item.question} className="rounded-[1.4rem] border border-white/10 px-6 py-5">
              <h3 className="display text-2xl">{item.question}</h3>
              <p className="mt-3 text-muted">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10 md:px-8">
        <p className="text-sm text-muted">
          Related work:{" "}
          <Link href="/services/app-development" className="text-white hover:text-accent">
            App Development
          </Link>
          {", "}
          <Link href="/services/ecommerce" className="text-white hover:text-accent">
            Ecommerce
          </Link>
          {", "}
          <Link href="/services/ui-ux" className="text-white hover:text-accent">
            UI/UX
          </Link>
          {", and "}
          <Link href="/services/wordpress-solutions" className="text-white hover:text-accent">
            WordPress Solutions
          </Link>
          .
        </p>
      </section>

      <section className="px-5 py-24 md:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 px-8 py-16 md:px-16">
          <div className="aurora pointer-events-none absolute -right-20 -top-20 h-72 w-72 opacity-70 blur-2xl" />
          <div className="relative">
            <h2 className="display section-title max-w-3xl">{content.ctaHeading}</h2>
            <p className="mt-5 max-w-xl body-copy">{content.ctaText}</p>
            <Link
              href="/contact"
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
import { PageHero } from "@/components/ui/Section";
import { PortfolioFilter } from "@/components/portfolio/PortfolioFilter";
import { getPublishedPortfolio } from "@/lib/data";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { buildStaticPageMetadata } from "@/lib/seo-meta";

export { PUBLIC_REVALIDATE_SECONDS as revalidate } from "@/lib/cache-revalidate";

export const metadata = buildStaticPageMetadata({
  title: "Portfolio: Websites, Apps and Online Stores",
  description:
    "See recent work from Mayonity: an online fashion store, a financial planning web app, a learning app and more. Real projects built by our remote team.",
  canonical: "/portfolio",
});

export default async function PortfolioPage() {
  const projects = await getPublishedPortfolio();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }])} />
      <PageHero eyebrow="Work" title="Products with gravity." copy="A sample of systems we have designed and engineered — commerce, operations, health, publishing and the field." />
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <PortfolioFilter projects={projects} />
      </section>
    </>
  );
}

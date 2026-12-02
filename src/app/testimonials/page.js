import { PageHero } from "@/components/ui/Section";
import { TestimonialsStage } from "@/components/home/TestimonialsStage";
import { getActiveTestimonials } from "@/lib/data";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { buildStaticPageMetadata } from "@/lib/seo-meta";

export const metadata = buildStaticPageMetadata({
  title: "Client Feedback",
  description:
    "Read what clients say about working with Mayonity. Feedback comes from real clients and we only publish what clients have written themselves.",
  canonical: "/testimonials",
});

export default async function TestimonialsPage() {
  const testimonials = await getActiveTestimonials();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Testimonials", path: "/testimonials" }])} />
      <PageHero eyebrow="Signal" title="What partners say after the launch lights fade." copy="A few notes from teams we have designed and engineered with." />
      <TestimonialsStage testimonials={testimonials} />
    </>
  );
}

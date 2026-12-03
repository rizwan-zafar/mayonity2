import { notFound } from "next/navigation";
import { getPostBySlug, getPublishedPostSlugs, getRelatedPosts, getSettings } from "@/lib/data";
import { extractFaqFromMarkdown, extractHeadings, renderMarkdown } from "@/lib/markdown";
import { documentTitle, stripTrailingBrand, siteUrl } from "@/lib/utils";
import { JsonLd, articleJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import { shareImagesMeta } from "@/lib/seo-meta";
import { AttributionTracker } from "@/components/analytics/AttributionTracker";
import { BlogArticleAnalytics } from "@/components/analytics/BlogArticleAnalytics";
import { BlogArticleView } from "@/components/blog/BlogArticleView";
import { BlogViewBeacon } from "@/components/blog/BlogViewBeacon";

export const revalidate = 3600;

function buildPhaseWithoutDb() {
  return process.env.NEXT_PHASE === "phase-production-build" && process.env.SKIP_DB_BUILD === "1";
}

export async function generateStaticParams() {
  if (buildPhaseWithoutDb()) return [];
  try {
    const rows = await getPublishedPostSlugs();
    return rows.map(({ slug }) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [post, settings] = await Promise.all([getPostBySlug(slug), getSettings()]);
  if (!post) notFound();
  const siteName = settings.siteName?.trim() || "Mayonity";
  const headline = stripTrailingBrand(post.seoTitle || post.title, siteName);
  const images = shareImagesMeta(post.featuredImage);
  return {
    title: documentTitle(post.seoTitle || post.title, siteName),
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: headline,
      description: post.metaDescription,
      url: siteUrl(`/blog/${post.slug}`),
      ...images.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title: headline,
      description: post.metaDescription,
      ...images.twitter,
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  const [related, settings] = await Promise.all([getRelatedPosts(post), getSettings()]);
  const html = renderMarkdown(post.content);
  const toc = extractHeadings(post.content);
  const faqs = extractFaqFromMarkdown(post.content);
  return (
    <>
      <BlogViewBeacon slug={post.slug} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd data={articleJsonLd(post, settings)} />
      {faqs.length ? <JsonLd data={faqPageJsonLd(faqs)} /> : null}
      <AttributionTracker path={`/blog/${post.slug}`} />
      <BlogArticleAnalytics />
      <BlogArticleView post={post} settings={settings} related={related} html={html} toc={toc} />
    </>
  );
}
import { Suspense } from "react";
import { PageHero } from "@/components/ui/Section";
import { getPublishedPosts } from "@/lib/data";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { buildStaticPageMetadata } from "@/lib/seo-meta";
import { BlogIndex } from "@/components/blog/BlogIndex";

export { PUBLIC_REVALIDATE_SECONDS as revalidate } from "@/lib/cache-revalidate";

export const metadata = buildStaticPageMetadata({
  title: "Blog: Cost Guides and Practical Software Advice",
  description:
    "Plain-English guides on what websites, apps and custom software cost in Singapore, Malaysia and Australia, plus advice on choosing the right team.",
  canonical: "/blog",
});

export default async function BlogPage() {
  const data = await getPublishedPosts({ take: 200 });
  const posts = data.posts.map((post) => ({
    ...post,
    tags: post.tags,
  }));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])} />
      <PageHero eyebrow="Journal" title="Notes from the studio." copy="Technology, product, design and the business of building what comes next." />
      <Suspense fallback={null}>
        <BlogIndex
          posts={posts}
          categories={data.categories}
          tags={data.tags}
          featured={data.featured}
          popular={data.popular}
        />
      </Suspense>
    </>
  );
}
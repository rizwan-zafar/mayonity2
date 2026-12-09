import { PageHero } from "@/components/ui/Section";
import { getPublishedPosts } from "@/lib/data";
import { filterBlogPosts } from "@/lib/blog-index-filter";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { buildStaticPageMetadata } from "@/lib/seo-meta";
import { BlogIndex } from "@/components/blog/BlogIndex";

export const revalidate = 86400;

export const metadata = buildStaticPageMetadata({
  title: "Blog: Cost Guides and Practical Software Advice",
  description:
    "Plain-English guides on what websites, apps and custom software cost in Singapore, Malaysia and Australia, plus advice on choosing the right team.",
  canonical: "/blog",
});

export default async function BlogPage({ searchParams }) {
  const sp = await searchParams;
  const q = typeof sp?.q === "string" ? sp.q : "";
  const category = typeof sp?.category === "string" ? sp.category : "";
  const tag = typeof sp?.tag === "string" ? sp.tag : "";

  const data = await getPublishedPosts({ take: 200 });
  const posts = data.posts.map((post) => ({
    ...post,
    tags: post.tags,
  }));
  const visible = filterBlogPosts(posts, { q, category, tag });

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])} />
      <PageHero eyebrow="Journal" title="Notes from the studio." copy="Technology, product, design and the business of building what comes next." />
      <BlogIndex
        posts={visible}
        categories={data.categories}
        tags={data.tags}
        featured={data.featured}
        popular={data.popular}
        q={q}
        category={category}
        tag={tag}
      />
    </>
  );
}
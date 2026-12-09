import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { SiteImage } from "@/components/ui/SiteImage";

/**
 * @param {{
 *   posts: object[];
 *   categories: object[];
 *   tags: object[];
 *   featured: object|null;
 *   popular: object[];
 *   q?: string;
 *   category?: string;
 *   tag?: string;
 * }} props
 */
export function BlogIndex({ posts, categories, tags, featured, popular, q = "", category = "", tag = "" }) {
  const showFeatured = Boolean(featured && !q && !category && !tag);

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-24 lg:grid-cols-[1.4fr_0.7fr] md:px-8">
      <div>
        {showFeatured ? (
          <a
            href={`/blog/${featured.slug}`}
            className="mb-8 block overflow-hidden rounded-[1.7rem] border border-white/10"
          >
            <div className="relative aspect-[16/8] w-full">
              <SiteImage
                src={featured.featuredImage}
                alt={featured.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 70rem"
              />
            </div>
            <div className="p-6">
              <p className="font-mono text-xs text-cyan">Featured · {featured.category?.name}</p>
              <h2 className="display mt-2 text-4xl">{featured.title}</h2>
              <p className="mt-3 text-muted">{featured.excerpt}</p>
            </div>
          </a>
        ) : null}
        <div className="grid gap-5">
          {posts.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="grid gap-4 rounded-[1.4rem] border border-white/10 p-4 md:grid-cols-[220px_1fr]"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-xl">
                <SiteImage src={post.featuredImage} alt={post.title} fill className="object-cover" sizes="220px" />
              </div>
              <div>
                <p className="font-mono text-xs text-cyan">
                  {post.category?.name} · {formatDate(post.publishedAt)}
                </p>
                <h2 className="display mt-2 text-3xl">{post.title}</h2>
                <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
      <aside className="space-y-6">
        <nav className="glass rounded-[1.4rem] p-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Tool</p>
          <Link href="/website-cost-calculator" className="mt-3 block text-sm text-white hover:text-accent">
            Website cost calculator
          </Link>
          <p className="mt-2 text-xs text-muted">Typical budgets for sites in Singapore, Malaysia and Australia.</p>
        </nav>
        <form className="glass rounded-[1.4rem] p-5" action="/blog" method="get">
          <label htmlFor="q" className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Search
          </label>
          <input
            id="q"
            name="q"
            defaultValue={q}
            className="mt-3 w-full rounded-full border border-white/10 bg-transparent px-4 py-2 text-sm"
            placeholder="Search articles"
          />
        </form>
        <div className="glass rounded-[1.4rem] p-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Categories</p>
          <div className="mt-4 grid gap-2 text-sm">
            {categories.map((item) => (
              <Link
                key={item.slug}
                href={`/blog?category=${item.slug}`}
                className={category === item.slug ? "text-white" : "text-muted"}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="glass rounded-[1.4rem] p-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Tags</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((item) => (
              <Link
                key={item.slug}
                href={`/blog?tag=${item.slug}`}
                className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="glass rounded-[1.4rem] p-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Popular</p>
          <div className="mt-4 grid gap-3">
            {popular.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="text-sm hover:text-accent">
                {post.title}
              </Link>
            ))}
          </div>
        </div>
      </aside>
    </section>
  );
}
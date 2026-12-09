/** @param {object[]} posts @param {{ q?: string; category?: string; tag?: string }} filters */
export function filterBlogPosts(posts, { q = "", category = "", tag = "" }) {
  const query = q.trim().toLowerCase();
  return posts.filter((post) => {
    if (category && post.category?.slug !== category) return false;
    if (tag && !post.tags?.some((row) => row.tag?.slug === tag)) return false;
    if (!query) return true;
    const hay = `${post.title} ${post.excerpt} ${post.content || ""}`.toLowerCase();
    return hay.includes(query);
  });
}
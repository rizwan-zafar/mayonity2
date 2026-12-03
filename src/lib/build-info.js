/** ISO build timestamp for sitemap static lastmod (set when Next loads config at build). */
export const STATIC_SITE_BUILD_DATE = new Date(
  process.env.BUILD_TIMESTAMP || Date.now()
);
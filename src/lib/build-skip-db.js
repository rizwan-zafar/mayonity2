/**
 * GitHub Actions / cpanel-pack build cannot reach cPanel MySQL (127.0.0.1).
 * Skip Prisma during static generation when SKIP_DB_BUILD=1 at build time.
 */
export function skipDbForBuild() {
  return (
    process.env.SKIP_DB_BUILD === "1" &&
    process.env.NEXT_PHASE === "phase-production-build"
  );
}

export const BUILD_EMPTY_HOME = {
  settings: {},
  socials: [],
  services: [],
  locations: [],
  stats: [],
  portfolio: [],
  testimonials: [],
  team: [],
  technologies: [],
  process: [],
};

export const BUILD_EMPTY_BLOG_INDEX = {
  posts: [],
  total: 0,
  categories: [],
  tags: [],
  featured: null,
  popular: [],
};
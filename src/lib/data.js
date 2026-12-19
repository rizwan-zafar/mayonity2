import { prisma } from "@/lib/prisma";
import { cache } from "react";
import {
  BUILD_EMPTY_BLOG_INDEX,
  BUILD_EMPTY_HOME,
  skipDbForBuild,
} from "@/lib/build-skip-db";

export const getSettings = cache(async () => {
  if (skipDbForBuild()) return {};
  const rows = await prisma.siteSetting.findMany();
  return Object.fromEntries(rows.map((row) => [row.key, row.value]));
});

export const getSocialLinks = cache(async () => {
  if (skipDbForBuild()) return [];
  return prisma.socialLink.findMany({ orderBy: { sortOrder: "asc" } });
});

export const getActiveServices = cache(async () => {
  if (skipDbForBuild()) return [];
  return prisma.service.findMany({
    where: { status: "active" },
    orderBy: { sortOrder: "asc" },
  });
});

export const getActiveLocations = cache(async () => {
  if (skipDbForBuild()) return [];
  return prisma.location.findMany({
    where: { status: "active" },
    orderBy: { sortOrder: "asc" },
  });
});

export async function getLocationBySlug(slug) {
  if (skipDbForBuild()) return null;
  return prisma.location.findFirst({
    where: { slug, status: "active" },
  });
}

export const getFeaturedPortfolio = cache(async () => {
  if (skipDbForBuild()) return [];
  return prisma.portfolio.findMany({
    where: { status: "published", featured: true },
    orderBy: { sortOrder: "asc" },
  });
});

export const getServiceBySlug = cache(async (slug) => {
  if (skipDbForBuild()) return null;
  return prisma.service.findFirst({
    where: { slug, status: "active" },
    include: {
      portfolios: {
        where: { status: "published" },
        orderBy: { sortOrder: "asc" },
        take: 6,
      },
    },
  });
});

export const getPortfoliosBySlugs = cache(async (slugs) => {
  if (skipDbForBuild()) return [];
  const ordered = [...new Set(slugs.map((slug) => String(slug || "").trim()).filter(Boolean))];
  if (!ordered.length) return [];
  const rows = await prisma.portfolio.findMany({
    where: { slug: { in: ordered }, status: "published" },
  });
  const bySlug = Object.fromEntries(rows.map((row) => [row.slug, row]));
  return ordered.map((slug) => bySlug[slug]).filter(Boolean);
});

export const getPublishedPortfolio = cache(async () => {
  if (skipDbForBuild()) return [];
  return prisma.portfolio.findMany({
    where: { status: "published" },
    orderBy: { sortOrder: "asc" },
    include: { images: { orderBy: { sortOrder: "asc" } } },
  });
});

export const getPortfolioBySlug = cache(async (slug) => {
  if (skipDbForBuild()) return null;
  return prisma.portfolio.findFirst({
    where: { slug, status: "published" },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      service: true,
    },
  });
});

export const getRelatedPortfolio = cache(async (slug, category) => {
  if (skipDbForBuild()) return [];
  return prisma.portfolio.findMany({
    where: {
      status: "published",
      slug: { not: slug },
      category,
    },
    take: 3,
    orderBy: { sortOrder: "asc" },
  });
});

export const getActiveTeam = cache(async () => {
  if (skipDbForBuild()) return [];
  return prisma.teamMember.findMany({
    where: { status: "active" },
    orderBy: { sortOrder: "asc" },
  });
});

export const getActiveTestimonials = cache(async () => {
  if (skipDbForBuild()) return [];
  return prisma.testimonial.findMany({
    where: { status: "active" },
    orderBy: { sortOrder: "asc" },
  });
});

export const getActiveClients = cache(async () => {
  if (skipDbForBuild()) return [];
  return prisma.client.findMany({
    where: { status: "active" },
    orderBy: { sortOrder: "asc" },
  });
});

export const getStatistics = cache(async () => {
  if (skipDbForBuild()) return [];
  return prisma.statistic.findMany({ orderBy: { sortOrder: "asc" } });
});

export const getTechnologies = cache(async () => {
  if (skipDbForBuild()) return [];
  return prisma.technology.findMany({
    where: { status: "active" },
    orderBy: { sortOrder: "asc" },
  });
});

export const getProcessSteps = cache(async () => {
  if (skipDbForBuild()) return [];
  return prisma.processStep.findMany({ orderBy: { sortOrder: "asc" } });
});

export async function getHomeData() {
  if (skipDbForBuild()) return { ...BUILD_EMPTY_HOME };
  const [
    settings,
    socials,
    services,
    locations,
    stats,
    portfolio,
    testimonials,
    team,
    technologies,
    process,
  ] = await Promise.all([
    getSettings(),
    getSocialLinks(),
    getActiveServices(),
    getActiveLocations(),
    getStatistics(),
    prisma.portfolio.findMany({
      where: { status: "published" },
      orderBy: { sortOrder: "asc" },
      take: 6,
    }),
    getActiveTestimonials(),
    prisma.teamMember.findMany({
      where: { status: "active" },
      orderBy: { sortOrder: "asc" },
      take: 6,
    }),
    getTechnologies(),
    getProcessSteps(),
  ]);

  return {
    settings,
    socials,
    services,
    locations,
    stats,
    portfolio,
    testimonials,
    team,
    technologies,
    process,
  };
}

export async function getPublishedPosts({
  category,
  tag,
  q,
  take = 12,
  skip = 0,
} = {}) {
  if (skipDbForBuild()) return { ...BUILD_EMPTY_BLOG_INDEX };
  const where = {
    published: true,
    ...(category ? { category: { slug: category } } : {}),
    ...(tag ? { tags: { some: { tag: { slug: tag } } } } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q } },
            { excerpt: { contains: q } },
            { content: { contains: q } },
          ],
        }
      : {}),
  };

  const [posts, total, categories, tags, featured, popular] = await Promise.all([
    prisma.blogPost.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      take,
      skip,
      include: {
        author: { select: { name: true, email: true } },
        category: true,
        tags: { include: { tag: true } },
      },
    }),
    prisma.blogPost.count({ where }),
    prisma.blogCategory.findMany({
      include: { _count: { select: { posts: true } } },
      orderBy: { name: "asc" },
    }),
    prisma.blogTag.findMany({ orderBy: { name: "asc" } }),
    prisma.blogPost.findFirst({
      where: { published: true, featured: true },
      include: {
        author: { select: { name: true } },
        category: true,
      },
      orderBy: { publishedAt: "desc" },
    }),
    prisma.blogPost.findMany({
      where: { published: true, popular: true },
      take: 4,
      orderBy: { publishedAt: "desc" },
      include: { category: true },
    }),
  ]);

  return { posts, total, categories, tags, featured, popular };
}

const blogPostDetailInclude = {
  author: { select: { name: true, email: true } },
  teamMember: { select: { name: true, position: true, photo: true } },
  category: true,
  tags: { include: { tag: true } },
};

export const getPostBySlug = cache(async (slug) => {
  if (skipDbForBuild()) return null;
  return prisma.blogPost.findFirst({
    where: { slug, published: true },
    include: blogPostDetailInclude,
  });
});

export async function getPostByIdForPreview(id) {
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) return null;
  return prisma.blogPost.findUnique({
    where: { id: numericId },
    include: blogPostDetailInclude,
  });
}

export async function getPublishedPostSlugs() {
  if (skipDbForBuild()) return [];
  return prisma.blogPost.findMany({
    where: { published: true },
    select: { slug: true },
  });
}

export async function getPublishedPortfolioSlugs() {
  if (skipDbForBuild()) return [];
  return prisma.portfolio.findMany({
    where: { status: "published" },
    select: { slug: true },
  });
}

export async function getRelatedPosts(post) {
  if (skipDbForBuild()) return [];
  return prisma.blogPost.findMany({
    where: {
      published: true,
      slug: { not: post.slug },
      categoryId: post.categoryId,
    },
    take: 3,
    orderBy: { publishedAt: "desc" },
    include: { category: true },
  });
}

export async function getAdminCounts() {
  const [
    projects,
    clients,
    team,
    testimonials,
    posts,
    messages,
    unread,
  ] = await Promise.all([
    prisma.portfolio.count(),
    prisma.client.count(),
    prisma.teamMember.count(),
    prisma.testimonial.count(),
    prisma.blogPost.count(),
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { status: "new" } }),
  ]);

  return { projects, clients, team, testimonials, posts, messages, unread };
}

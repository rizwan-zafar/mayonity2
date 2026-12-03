import { NextResponse } from "next/server";
import { incrementBlogPostViews } from "@/lib/blog-views";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(_request, { params }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findFirst({
    where: { slug, published: true },
    select: { id: true },
  });
  if (!post) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  await incrementBlogPostViews(post.id).catch(() => {});
  return NextResponse.json({ ok: true });
}
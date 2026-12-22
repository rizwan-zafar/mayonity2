import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { redirect } from "next/navigation";
import { savePost } from "@/app/actions/admin";
import { Field } from "@/components/admin/AdminShell";
import { TagPicker } from "@/components/admin/TagPicker";
import { UploadField } from "@/components/admin/UploadField";
import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";
import { AdminFormPendingOverlay } from "@/components/admin/AdminFormPendingOverlay";
import { BlogPostPreview } from "@/components/admin/BlogPostPreview";

export default async function PostFormPage({ params }) {
  if (!(await requireAdmin())) redirect("/admin/login");
  const { id } = await params;
  const item = id === "new" ? null : await prisma.blogPost.findUnique({
    where: { id: Number(id) },
    include: { tags: true },
  });
  const [categories, tags, team] = await Promise.all([
    prisma.blogCategory.findMany({ orderBy: { name: "asc" } }),
    prisma.blogTag.findMany({ orderBy: { name: "asc" } }),
    prisma.teamMember.findMany({
      where: { status: "active" },
      orderBy: { sortOrder: "asc" },
      select: { id: true, name: true, position: true },
    }),
  ]);
  const selected = new Set((item?.tags || []).map((row) => row.tagId));

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,28rem)_1fr] lg:items-start lg:gap-10">
    <form action={savePost} className="relative grid max-w-3xl gap-4 lg:max-w-none">
      <h1 className="display text-4xl">{item ? "Edit post" : "New post"}</h1>
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Field label="Title" name="title" defaultValue={item?.title} required />
      <Field label="Slug" name="slug" defaultValue={item?.slug} />
      <Field label="SEO title" name="seoTitle" defaultValue={item?.seoTitle || ""} />
      <Field label="Meta description" name="metaDescription" defaultValue={item?.metaDescription} textarea />
      <Field label="Excerpt" name="excerpt" defaultValue={item?.excerpt} textarea />
      <Field label="Content (Markdown)" name="content" defaultValue={item?.content} textarea />
      <UploadField
        label="Featured image"
        name="featuredImage"
        defaultValue={item?.featuredImage}
        required
        previewAspect="16/9"
        hint={
          <>
            <strong className="font-medium text-white/80">Recommended: 1600×900 px (16:9).</strong> The site crops
            images to fill the frame—keep faces, logos, and text near the center. Posts marked{" "}
            <strong className="font-medium text-white/80">Featured</strong> on the blog home use a wider{" "}
            <strong className="font-medium text-white/80">2:1</strong> crop at the top of the page.
          </>
        }
      />
      <label className="grid gap-1 text-sm">
        Category
        <select name="categoryId" defaultValue={item?.categoryId || categories[0]?.id} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        Author (team member)
        <select
          name="teamMemberId"
          defaultValue={item?.teamMemberId ?? ""}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-2"
        >
          <option value="">No author</option>
          {team.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name} — {member.position}
            </option>
          ))}
        </select>
      </label>
      <TagPicker tags={tags} selected={[...selected]} />
      <label className="text-sm"><input type="checkbox" name="published" defaultChecked={item?.published} /> Published</label>
      <label className="text-sm"><input type="checkbox" name="featured" defaultChecked={item?.featured} /> Featured</label>
      <label className="text-sm"><input type="checkbox" name="popular" defaultChecked={item?.popular} /> Popular</label>
      <AdminSubmitButton pendingLabel="Saving…">Save</AdminSubmitButton>
      <AdminFormPendingOverlay />
    </form>
    <div className="min-w-0">
      {item ? (
        <BlogPostPreview postId={item.id} className="lg:sticky lg:top-24" />
      ) : (
        <p className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-muted">
          Save the post once to enable live preview. The preview uses the same layout as the public blog article page.
        </p>
      )}
    </div>
    </div>
  );
}

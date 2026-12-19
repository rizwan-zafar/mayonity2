import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { redirect } from "next/navigation";
import { saveService } from "@/app/actions/admin";
import { Field } from "@/components/admin/AdminShell";
import { UploadField } from "@/components/admin/UploadField";
import { ServiceFaqEditor } from "@/components/admin/ServiceFaqEditor";
import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";
import { AdminFormPendingOverlay } from "@/components/admin/AdminFormPendingOverlay";
import { parseJson } from "@/lib/utils";
import { ServicePageContentFields } from "@/components/admin/ServicePageContentFields";

function parseServiceFaqs(value) {
  const items = parseJson(value, []);
  if (!Array.isArray(items)) return [];
  return [...items]
    .filter((item) => item && typeof item === "object")
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
}

export default async function ServiceFormPage({ params }) {
  if (!(await requireAdmin())) redirect("/admin/login");
  const { id } = await params;
  const item = id === "new" ? null : await prisma.service.findUnique({ where: { id: Number(id) } });
  const lines = (value) => parseJson(value, []).join("\n");
  const showPageContent =
    item?.useCustomPageLayout || item?.slug === "web-development" || item?.pageContent != null;

  return (
    <form action={saveService} className="relative grid max-w-3xl gap-4">
      <h1 className="display text-4xl">{item ? "Edit service" : "New service"}</h1>
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Field label="Name" name="name" defaultValue={item?.name} required />
      <Field label="SEO title" name="seoTitle" defaultValue={item?.seoTitle || ""} />
      <Field label="Meta description" name="metaDescription" defaultValue={item?.metaDescription || ""} textarea />
      <Field label="Slug" name="slug" defaultValue={item?.slug} />
      <Field label="Number" name="number" defaultValue={item?.number} />
      <Field label="Category" name="category" defaultValue={item?.category} />
      <Field label="Icon" name="icon" defaultValue={item?.icon} />
      <UploadField label="Image" name="image" defaultValue={item?.image || ""} />
      <Field label="Status" name="status" defaultValue={item?.status} />
      <Field label="Sort order" name="sortOrder" type="number" defaultValue={item?.sortOrder ?? 0} />
      <Field label="Short description" name="shortDesc" defaultValue={item?.shortDesc} textarea />
      <Field label="Description" name="description" defaultValue={item?.description} textarea />
      <Field label="What we build" name="whatWeBuild" defaultValue={item?.whatWeBuild} textarea />
      <Field
        label="Section heading (optional; default: What we build)"
        name="sectionHeading"
        defaultValue={item?.sectionHeading || ""}
      />
      <Field
        label="CTA text (optional; default: Tell us about your project and we'll reply within one business day.)"
        name="ctaText"
        defaultValue={item?.ctaText || ""}
        textarea
      />
      <Field label="Approach" name="approach" defaultValue={item?.approach} textarea />
      <Field label="Technologies (one per line)" name="technologies" defaultValue={lines(item?.technologies)} textarea />
      <Field label="Benefits" name="benefits" defaultValue={lines(item?.benefits)} textarea />
      <Field label="Features" name="features" defaultValue={lines(item?.features)} textarea />
      <ServiceFaqEditor defaultItems={parseServiceFaqs(item?.faqs)} />
      <ServicePageContentFields
        pageContent={item?.pageContent}
        useCustomPageLayout={item?.useCustomPageLayout || item?.slug === "web-development"}
        show={showPageContent}
      />
      <AdminSubmitButton pendingLabel="Saving…">Save</AdminSubmitButton>
      <AdminFormPendingOverlay />
    </form>
  );
}

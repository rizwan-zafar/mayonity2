import { Field } from "@/components/admin/AdminShell";
import {
  defaultWebDevelopmentPageContentJson,
  pageContentToFormFields,
} from "@/lib/web-development-page-content";
import { parseJson } from "@/lib/utils";

export function ServicePageContentFields({ pageContent, useCustomPageLayout, show }) {
  if (!show) return null;
  const stored =
    pageContent != null
      ? typeof pageContent === "string"
        ? parseJson(pageContent, null)
        : pageContent
      : null;
  const fields = pageContentToFormFields(stored ?? defaultWebDevelopmentPageContentJson());

  return (
    <fieldset className="grid gap-4 rounded-2xl border border-white/10 p-4">
      <legend className="display text-2xl px-1">Page content</legend>
      <p className="text-xs text-muted">
        Custom layout for long-form service pages. Cards and steps use one line each:{" "}
        <span className="font-mono">title | text</span>. Price links use{" "}
        <span className="font-mono">label | href</span>.
      </p>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="useCustomPageLayout"
          defaultChecked={Boolean(useCustomPageLayout)}
          className="rounded"
        />
        Use custom page layout
      </label>
      <Field label="Hero headline" name="pageHeroText" defaultValue={fields.pageHeroText} />
      <Field label="Hero intro" name="pageIntroLine" defaultValue={fields.pageIntroLine} textarea />
      <Field label="Cards section heading" name="pageCardsHeading" defaultValue={fields.pageCardsHeading} />
      <Field label="Cards section intro" name="pageCardsIntro" defaultValue={fields.pageCardsIntro} textarea />
      <Field
        label="Cards (title | text, one per line)"
        name="pageCards"
        defaultValue={fields.pageCards}
        textarea
      />
      <Field label="Outgrow section heading" name="pageOutgrowHeading" defaultValue={fields.pageOutgrowHeading} />
      <Field label="Outgrow section body" name="pageOutgrowText" defaultValue={fields.pageOutgrowText} textarea />
      <Field
        label="Outgrow bullets (one per line)"
        name="pageOutgrowBullets"
        defaultValue={fields.pageOutgrowBullets}
        textarea
      />
      <Field label="Outgrow closing line" name="pageOutgrowClosing" defaultValue={fields.pageOutgrowClosing} textarea />
      <Field label="Steps section heading" name="pageStepsHeading" defaultValue={fields.pageStepsHeading} />
      <Field
        label="Steps (title | text, one per line)"
        name="pageSteps"
        defaultValue={fields.pageSteps}
        textarea
      />
      <Field label="Off-the-shelf heading" name="pageOffShelfHeading" defaultValue={fields.pageOffShelfHeading} />
      <Field label="Off-the-shelf intro" name="pageOffShelfText" defaultValue={fields.pageOffShelfText} textarea />
      <Field
        label="Off-the-shelf bullets (one per line)"
        name="pageOffShelfBullets"
        defaultValue={fields.pageOffShelfBullets}
        textarea
      />
      <Field
        label="Off-the-shelf closing"
        name="pageOffShelfClosing"
        defaultValue={fields.pageOffShelfClosing}
        textarea
      />
      <Field
        label="Technologies (one per line)"
        name="pageTechnologies"
        defaultValue={fields.pageTechnologies}
        textarea
      />
      <Field
        label="Capabilities (one per line)"
        name="pageCapabilities"
        defaultValue={fields.pageCapabilities}
        textarea
      />
      <Field label="Audiences (one per line)" name="pageAudiences" defaultValue={fields.pageAudiences} textarea />
      <Field label="Price note (optional)" name="pagePriceNote" defaultValue={fields.pagePriceNote} textarea />
      <Field
        label="Price links (label | href, one per line)"
        name="pagePriceLinks"
        defaultValue={fields.pagePriceLinks}
        textarea
      />
      <Field
        label="Case studies (portfolio slug per line, in order)"
        name="pageCaseStudies"
        defaultValue={fields.pageCaseStudies}
        textarea
      />
      <Field label="CTA heading" name="pageCtaHeading" defaultValue={fields.pageCtaHeading} />
      <Field label="CTA text" name="pageCtaText" defaultValue={fields.pageCtaText} textarea />
    </fieldset>
  );
}
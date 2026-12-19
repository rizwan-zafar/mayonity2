import { parseJson } from "@/lib/utils";
import fallbackBundle from "./web-development-page-fallback.json";

export const WEB_DEVELOPMENT_PAGE_FALLBACK = fallbackBundle.pageContent;
export const WEB_DEVELOPMENT_FAQ_FALLBACK = fallbackBundle.faqs;

function trimStrings(value) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeTitleTextItems(items) {
  if (!Array.isArray(items)) return [];
  return items
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const title = trimStrings(item.title);
      const text = trimStrings(item.text ?? item.copy);
      if (!title || !text) return null;
      return { title, text };
    })
    .filter(Boolean);
}

function normalizeStringList(items) {
  if (!Array.isArray(items)) return [];
  return items.map((item) => (typeof item === "string" ? item.trim() : "")).filter(Boolean);
}

function normalizeCaseStudies(items) {
  if (!Array.isArray(items)) return [];
  return items
    .map((item) => {
      if (typeof item === "string") {
        const slug = item.trim();
        return slug ? { portfolioSlug: slug } : null;
      }
      if (item && typeof item === "object") {
        const portfolioSlug = trimStrings(item.portfolioSlug);
        return portfolioSlug ? { portfolioSlug } : null;
      }
      return null;
    })
    .filter(Boolean);
}

function normalizePriceLinks(items) {
  if (!Array.isArray(items)) return [];
  return items
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const label = trimStrings(item.label);
      const href = trimStrings(item.href);
      if (!label || !href) return null;
      return { label, href };
    })
    .filter(Boolean);
}

/** @param {unknown} raw */
export function normalizeWebDevelopmentPageContent(raw) {
  const base = raw && typeof raw === "object" ? raw : {};
  return {
    heroText: trimStrings(base.heroText),
    introLine: trimStrings(base.introLine),
    cardsHeading: trimStrings(base.cardsHeading),
    cardsIntro: trimStrings(base.cardsIntro),
    cards: normalizeTitleTextItems(base.cards),
    outgrowHeading: trimStrings(base.outgrowHeading),
    outgrowText: trimStrings(base.outgrowText),
    outgrowBullets: normalizeStringList(base.outgrowBullets),
    outgrowClosing: trimStrings(base.outgrowClosing),
    stepsHeading: trimStrings(base.stepsHeading),
    steps: normalizeTitleTextItems(base.steps),
    offShelfHeading: trimStrings(base.offShelfHeading),
    offShelfText: trimStrings(base.offShelfText),
    offShelfBullets: normalizeStringList(base.offShelfBullets),
    offShelfClosing: trimStrings(base.offShelfClosing),
    technologies: normalizeStringList(base.technologies),
    capabilities: normalizeStringList(base.capabilities),
    audiences: normalizeStringList(base.audiences),
    priceNote: trimStrings(base.priceNote),
    priceLinks: normalizePriceLinks(base.priceLinks),
    caseStudies: normalizeCaseStudies(base.caseStudies),
    ctaHeading: trimStrings(base.ctaHeading),
    ctaText: trimStrings(base.ctaText),
  };
}

export function resolveWebDevelopmentPageContent(service) {
  if (service?.pageContent == null) {
    return { ...WEB_DEVELOPMENT_PAGE_FALLBACK, fromDatabase: false };
  }
  const raw = service.pageContent;
  const parsed =
    typeof raw === "string" ? parseJson(raw, null) : raw && typeof raw === "object" ? raw : null;
  if (parsed == null || typeof parsed !== "object") {
    return { ...WEB_DEVELOPMENT_PAGE_FALLBACK, fromDatabase: false };
  }
  const normalized = normalizeWebDevelopmentPageContent(parsed);
  return { ...WEB_DEVELOPMENT_PAGE_FALLBACK, ...normalized, fromDatabase: true };
}

export function resolveWebDevelopmentFaqs(service) {
  const fromDb = parseJson(service?.faqs, [])
    .filter((item) => item?.question && item?.answer)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  if (fromDb.length) return fromDb;
  return WEB_DEVELOPMENT_FAQ_FALLBACK;
}

function lines(value) {
  return String(value || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function titleTextFromLines(value) {
  return lines(value).map((line) => {
    const pipe = line.indexOf("|");
    if (pipe === -1) return { title: line, text: "" };
    return {
      title: line.slice(0, pipe).trim(),
      text: line.slice(pipe + 1).trim(),
    };
  });
}

function priceLinksFromLines(value) {
  return lines(value).map((line) => {
    const pipe = line.indexOf("|");
    if (pipe === -1) return { label: line, href: "" };
    return { label: line.slice(0, pipe).trim(), href: line.slice(pipe + 1).trim() };
  });
}

export function pageContentFromForm(formData) {
  const content = normalizeWebDevelopmentPageContent({
    heroText: formData.get("pageHeroText"),
    introLine: formData.get("pageIntroLine"),
    cardsHeading: formData.get("pageCardsHeading"),
    cardsIntro: formData.get("pageCardsIntro"),
    cards: titleTextFromLines(formData.get("pageCards")),
    outgrowHeading: formData.get("pageOutgrowHeading"),
    outgrowText: formData.get("pageOutgrowText"),
    outgrowBullets: lines(formData.get("pageOutgrowBullets")),
    outgrowClosing: formData.get("pageOutgrowClosing"),
    stepsHeading: formData.get("pageStepsHeading"),
    steps: titleTextFromLines(formData.get("pageSteps")),
    offShelfHeading: formData.get("pageOffShelfHeading"),
    offShelfText: formData.get("pageOffShelfText"),
    offShelfBullets: lines(formData.get("pageOffShelfBullets")),
    offShelfClosing: formData.get("pageOffShelfClosing"),
    technologies: lines(formData.get("pageTechnologies")),
    capabilities: lines(formData.get("pageCapabilities")),
    audiences: lines(formData.get("pageAudiences")),
    priceNote: formData.get("pagePriceNote"),
    priceLinks: priceLinksFromLines(formData.get("pagePriceLinks")),
    caseStudies: lines(formData.get("pageCaseStudies")).map((portfolioSlug) => ({ portfolioSlug })),
    ctaHeading: formData.get("pageCtaHeading"),
    ctaText: formData.get("pageCtaText"),
  });
  return content;
}

export function pageContentToFormFields(content) {
  const c = content ? normalizeWebDevelopmentPageContent(content) : normalizeWebDevelopmentPageContent({});
  const joinLines = (items) => (items || []).join("\n");
  const titleTextLines = (items) =>
    (items || []).map((item) => `${item.title} | ${item.text}`).join("\n");
  const linkLines = (items) => (items || []).map((item) => `${item.label} | ${item.href}`).join("\n");
  return {
    pageHeroText: c.heroText,
    pageIntroLine: c.introLine,
    pageCardsHeading: c.cardsHeading,
    pageCardsIntro: c.cardsIntro,
    pageCards: titleTextLines(c.cards),
    pageOutgrowHeading: c.outgrowHeading,
    pageOutgrowText: c.outgrowText,
    pageOutgrowBullets: joinLines(c.outgrowBullets),
    pageOutgrowClosing: c.outgrowClosing,
    pageStepsHeading: c.stepsHeading,
    pageSteps: titleTextLines(c.steps),
    pageOffShelfHeading: c.offShelfHeading,
    pageOffShelfText: c.offShelfText,
    pageOffShelfBullets: joinLines(c.offShelfBullets),
    pageOffShelfClosing: c.offShelfClosing,
    pageTechnologies: joinLines(c.technologies),
    pageCapabilities: joinLines(c.capabilities),
    pageAudiences: joinLines(c.audiences),
    pagePriceNote: c.priceNote,
    pagePriceLinks: linkLines(c.priceLinks),
    pageCaseStudies: (c.caseStudies || []).map((item) => item.portfolioSlug).join("\n"),
    pageCtaHeading: c.ctaHeading,
    pageCtaText: c.ctaText,
  };
}

export function defaultWebDevelopmentPageContentJson() {
  return JSON.parse(JSON.stringify(WEB_DEVELOPMENT_PAGE_FALLBACK));
}
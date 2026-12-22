import { siteUrl } from "@/lib/utils";

const ORGANIZATION_DIRECTORY_PROFILES = [
  "https://www.goodfirms.co/company/mayonity",
  "https://www.sortlist.com/agency/mayonity",
  "https://www.crunchbase.com/organization/mayonity",
];

export function organizationJsonLd(settings, socials = []) {
  const sameAs = [
    ...new Set([
      ...socials.map((item) => item.url).filter(Boolean),
      ...ORGANIZATION_DIRECTORY_PROFILES,
    ]),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.siteName || "Mayonity",
    url: siteUrl(),
    logo: siteUrl("/logo.png"),
    email: settings.email,
    telephone: settings.phone,
    address: settings.address
      ? {
          "@type": "PostalAddress",
          streetAddress: settings.address,
        }
      : undefined,
    sameAs,
    description:
      settings.description ||
      "Mayonity is a software development company creating intelligent digital experiences for businesses ready for the future.",
  };
}

export function websiteJsonLd(settings) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings.siteName || "Mayonity",
    url: siteUrl(),
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl("/blog")}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: siteUrl(item.path),
    })),
  };
}

export function articleJsonLd(post, settings) {
  const team = post.teamMember;
  const author = team
    ? {
        "@type": "Person",
        name: team.name,
        jobTitle: team.position,
        url: siteUrl("/team"),
        ...(team.photo
          ? {
              image: team.photo.startsWith("http") ? team.photo : siteUrl(team.photo),
            }
          : {}),
      }
    : {
        "@type": "Person",
        name: post.author?.name || settings.siteName || "Mayonity",
      };

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.seoTitle || post.title,
    description: post.metaDescription,
    image: post.featuredImage?.startsWith("http")
      ? post.featuredImage
      : siteUrl(post.featuredImage),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author,
    publisher: {
      "@type": "Organization",
      name: settings.siteName || "Mayonity",
      logo: {
        "@type": "ImageObject",
        url: siteUrl("/logo.png"),
      },
    },
    mainEntityOfPage: siteUrl(`/blog/${post.slug}`),
  };
}

export function localBusinessJsonLd(settings) {
  if (!settings.address) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: settings.siteName || "Mayonity",
    url: siteUrl(),
    telephone: settings.phone,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
    },
    openingHours: settings.businessHours,
  };
}

export function faqPageJsonLd(items) {
  if (!items?.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function locationServiceJsonLd(location, settings) {
  const description =
    (location.metaDescription && location.metaDescription.trim()) || location.intro;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: (location.seoTitle && location.seoTitle.trim()) || location.h1,
    description,
    url: siteUrl(`/${location.slug}`),
    provider: {
      "@type": "Organization",
      name: settings.siteName || "Mayonity",
      url: siteUrl(),
    },
    areaServed: {
      "@type": "Country",
      name: location.name,
    },
  };
}

export function workflowAutomationServiceJsonLd(description) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Workflow automation for small business",
    description,
    url: siteUrl("/workflow-automation"),
    provider: {
      "@type": "Organization",
      name: "Mayonity",
      url: siteUrl(),
    },
    areaServed: [
      { "@type": "Country", name: "Singapore" },
      { "@type": "Country", name: "Malaysia" },
      { "@type": "Country", name: "Australia" },
    ],
  };
}

export function serviceJsonLd(service, settings) {
  const description =
    (service.metaDescription && service.metaDescription.trim()) ||
    service.shortDesc ||
    service.description;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: (service.seoTitle && service.seoTitle.trim()) || service.name,
    description,
    url: siteUrl(`/services/${service.slug}`),
    provider: {
      "@type": "Organization",
      name: settings.siteName || "Mayonity",
      url: siteUrl(),
    },
    areaServed: [
      { "@type": "Country", name: "Singapore" },
      { "@type": "Country", name: "Malaysia" },
      { "@type": "Country", name: "Australia" },
    ],
  };
}

export function JsonLd({ data }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

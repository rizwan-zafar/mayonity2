import { siteUrl } from "@/lib/utils";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/admin", "/api/", "/intake", "/leadflow"],
    },
    sitemap: siteUrl("/sitemap.xml"),
  };
}

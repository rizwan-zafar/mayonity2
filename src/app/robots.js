import { siteUrl } from "@/lib/utils";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/admin", "/api/", "/intake"],
    },
    sitemap: siteUrl("/sitemap.xml"),
  };
}

"use client";

import { useEffect } from "react";

/** Records a blog view without forcing the article route to be fully dynamic. */
export function BlogViewBeacon({ slug }) {
  useEffect(() => {
    if (!slug) return;
    const key = `mayonity:blog-view:${slug}`;
    if (typeof sessionStorage !== "undefined" && sessionStorage.getItem(key)) return;
    fetch(`/api/blog/${encodeURIComponent(slug)}/view`, { method: "POST", keepalive: true })
      .then(() => {
        try {
          sessionStorage.setItem(key, "1");
        } catch {
          /* ignore */
        }
      })
      .catch(() => {});
  }, [slug]);

  return null;
}
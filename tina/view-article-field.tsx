import React from "react";

export default function ViewArticleField() {
  function openArticle() {
    const match = window.location.hash.match(/\/collections\/edit\/posts\/(.+)$/);
    const filename = match ? decodeURIComponent(match[1]).split("/").pop() || "" : "";
    const slug = filename.replace(/\.mdx$/, "");
    if (!slug) return;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    window.open(`${siteUrl}/blog/${encodeURIComponent(slug)}`, "_blank", "noopener,noreferrer");
  }

  return <div style={{ padding: "0 0 16px", borderBottom: "1px solid #e5e7eb", marginBottom: 20 }}><button type="button" onClick={openArticle}>View Article</button></div>;
}

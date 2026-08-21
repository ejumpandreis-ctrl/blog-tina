import React from "react";

export default function ViewPageField() {
  function openPage() {
    const slug = document.querySelector<HTMLInputElement>('input[name="slug"]')?.value.trim();
    if (!slug) return;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    window.open(`${siteUrl}/${encodeURIComponent(slug)}`, "_blank", "noopener,noreferrer");
  }

  return <div style={{ padding: "0 0 16px", borderBottom: "1px solid #e5e7eb", marginBottom: 20 }}><button type="button" onClick={openPage}>View Page</button></div>;
}

import React from "react";

type PreviewButtonFieldProps = {
  input: { name: string };
};

export default function PreviewButtonField({ input }: PreviewButtonFieldProps) {
  function openPreview() {
    const slugInput = document.querySelector<HTMLInputElement>('input[name="slug"]');
    const slug = slugInput?.value.trim();
    if (!slug) return;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    window.open(`${siteUrl}/preview-link/${encodeURIComponent(slug)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div style={{ padding: "0 0 16px", borderBottom: "1px solid #e5e7eb", marginBottom: 20 }}>
      <button style={{ backgroundColor: "#000", color: "#fff", padding: ".8rem 1.1rem", fontSize: ".8rem", letterSpacing: ".08em", textTransform: "uppercase" }} type="button" onClick={openPreview}>
        View Draft Page
      </button>
    </div>
  );
}

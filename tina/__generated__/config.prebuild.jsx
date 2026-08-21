// tina/config.ts
import { defineConfig, LocalAuthProvider } from "tinacms";

// tina/preview-button-field.tsx
import React from "react";
function PreviewButtonField({ input }) {
  function openPreview() {
    const slugInput = document.querySelector('input[name="slug"]');
    const slug = slugInput?.value.trim();
    if (!slug) return;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    window.open(`${siteUrl}/preview-link/${encodeURIComponent(slug)}`, "_blank", "noopener,noreferrer");
  }
  return React.createElement("div", { style: { padding: "0 0 16px", borderBottom: "1px solid #e5e7eb", marginBottom: 20 } }, React.createElement("button", { style: { backgroundColor: "#000", color: "#fff", padding: ".8rem 1.1rem", fontSize: ".8rem", letterSpacing: ".08em", textTransform: "uppercase" }, type: "button", onClick: openPreview }, "View Draft Page"));
}

// tina/published-field.tsx
import React2 from "react";
function PublishedField({ input, field, defaultValue }) {
  const checked = typeof input.value === "boolean" ? input.value : defaultValue;
  return React2.createElement("label", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 20 } }, React2.createElement("input", { name: input.name, type: "checkbox", checked, onChange: input.onChange, onBlur: input.onBlur, onFocus: input.onFocus }), React2.createElement("span", null, field.label || "Publicat"));
}
function PublishedPageField(props) {
  return React2.createElement(PublishedField, { ...props, defaultValue: true });
}
function DraftPublishedField(props) {
  return React2.createElement(PublishedField, { ...props, defaultValue: false });
}

// tina/page-fields.ts
var pageTemplates = [
  {
    name: "banner",
    label: "Banner",
    fields: [
      { type: "string", name: "eyebrow", label: "Text mic" },
      { type: "string", name: "title", label: "Titlu", required: true },
      { type: "string", name: "text", label: "Text" },
      { type: "image", name: "image", label: "Imagine" },
      { type: "string", name: "buttonLabel", label: "Text buton" },
      { type: "string", name: "buttonLink", label: "Link buton" }
    ]
  },
  {
    name: "columns",
    label: "Coloane",
    fields: [
      { type: "string", name: "title", label: "Titlu sec\u021Biune", required: true },
      { type: "number", name: "columns", label: "Num\u0103r coloane" },
      {
        type: "object",
        name: "items",
        label: "Elemente",
        list: true,
        ui: { itemProps: (item) => ({ label: item?.title }) },
        fields: [
          { type: "string", name: "title", label: "Titlu" },
          { type: "string", name: "text", label: "Text" },
          { type: "image", name: "image", label: "Imagine" },
          { type: "string", name: "linkLabel", label: "Text link" },
          { type: "string", name: "link", label: "Link" }
        ]
      }
    ]
  },
  {
    name: "slider",
    label: "Slider Swiper",
    fields: [
      { type: "string", name: "title", label: "Titlu sec\u021Biune", required: true },
      {
        type: "object",
        name: "slides",
        label: "Slide-uri",
        list: true,
        ui: { itemProps: (item) => ({ label: item?.title }) },
        fields: [
          { type: "string", name: "title", label: "Titlu" },
          { type: "string", name: "text", label: "Text" },
          { type: "image", name: "image", label: "Imagine" },
          { type: "string", name: "link", label: "Link" }
        ]
      }
    ]
  },
  {
    name: "contactForm",
    label: "Formular contact",
    fields: [
      { type: "string", name: "title", label: "Titlu", required: true },
      { type: "string", name: "intro", label: "Introducere" },
      { type: "string", name: "form", label: "Slug formular", required: true }
    ]
  },
  {
    name: "richText",
    label: "Text bogat",
    fields: [{ type: "rich-text", name: "content", label: "Con\u021Binut" }]
  }
];
var sharedPageFields = [
  { type: "string", name: "title", label: "Titlu", isTitle: true, required: true },
  { type: "string", name: "slug", label: "Slug", required: true },
  { type: "string", name: "excerpt", label: "Descriere" },
  {
    type: "object",
    name: "blocks",
    label: "Sec\u021Biuni pagin\u0103",
    list: true,
    ui: { visualSelector: true },
    templates: pageTemplates
  },
  { type: "rich-text", name: "body", label: "Con\u021Binut", isBody: true }
];
var pageFields = [
  sharedPageFields[0],
  sharedPageFields[1],
  { type: "boolean", name: "published", label: "Publicat", ui: { component: PublishedPageField } },
  ...sharedPageFields.slice(2)
];
var draftPageFields = [
  { type: "string", name: "previewAction", label: "Preview", ui: { component: PreviewButtonField } },
  sharedPageFields[0],
  sharedPageFields[1],
  { type: "boolean", name: "published", label: "Publicat", ui: { component: DraftPublishedField } },
  ...sharedPageFields.slice(2)
];

// tina/view-article-field.tsx
import React3 from "react";
function ViewArticleField() {
  function openArticle() {
    const match = window.location.hash.match(/\/collections\/edit\/posts\/(.+)$/);
    const filename = match ? decodeURIComponent(match[1]).split("/").pop() || "" : "";
    const slug = filename.replace(/\.mdx$/, "");
    if (!slug) return;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    window.open(`${siteUrl}/blog/${encodeURIComponent(slug)}`, "_blank", "noopener,noreferrer");
  }
  return React3.createElement("div", { style: { padding: "0 0 16px", borderBottom: "1px solid #e5e7eb", marginBottom: 20 } }, React3.createElement("button", { type: "button", onClick: openArticle }, "View Article"));
}

// tina/view-page-field.tsx
import React4 from "react";
function ViewPageField() {
  function openPage() {
    const slug = document.querySelector('input[name="slug"]')?.value.trim();
    if (!slug) return;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    window.open(`${siteUrl}/${encodeURIComponent(slug)}`, "_blank", "noopener,noreferrer");
  }
  return React4.createElement("div", { style: { padding: "0 0 16px", borderBottom: "1px solid #e5e7eb", marginBottom: 20 } }, React4.createElement("button", { type: "button", onClick: openPage }, "View Page"));
}

// tina/config.ts
var config_default = defineConfig({
  branch: "main",
  contentApiUrlOverride: "/api/tina/gql",
  authProvider: new LocalAuthProvider(),
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  media: {
    tina: {
      publicFolder: "public",
      mediaRoot: "uploads"
    }
  },
  build: {
    outputFolder: "admin",
    publicFolder: "public"
  },
  schema: {
    collections: [
      {
        name: "settings",
        label: "Set\u0103ri site",
        path: "content/settings",
        format: "json",
        match: { include: "site" },
        fields: [
          {
            type: "object",
            name: "header",
            label: "Header",
            fields: [
              { type: "string", name: "siteName", label: "Nume site", required: true },
              { type: "image", name: "logo", label: "Logo" },
              {
                type: "object",
                name: "menu",
                label: "Meniu",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.label }) },
                fields: [
                  { type: "string", name: "label", label: "Etichet\u0103", required: true },
                  { type: "string", name: "href", label: "Link", required: true }
                ]
              }
            ]
          },
          {
            type: "object",
            name: "footer",
            label: "Footer",
            fields: [
              { type: "string", name: "copyright", label: "Copyright" },
              { type: "string", name: "text", label: "Text footer" },
              {
                type: "object",
                name: "links",
                label: "Linkuri",
                list: true,
                fields: [
                  { type: "string", name: "label", label: "Etichet\u0103" },
                  { type: "string", name: "href", label: "Link" }
                ]
              }
            ]
          }
        ]
      },
      {
        name: "pages",
        label: "Pagini",
        path: "content/pages",
        format: "mdx",
        fields: [{ type: "string", name: "viewAction", label: "Vizualizare", ui: { component: ViewPageField } }, ...pageFields],
        ui: {
          router: ({ document: document2 }) => `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/${encodeURIComponent(document2._sys.filename)}`,
          beforeSubmit: async ({ values }) => {
            if (values.published !== false) return values;
            const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
            const response = await fetch(`${siteUrl}/api/unpublish-page`, {
              method: "POST",
              credentials: "include",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(values)
            });
            if (!response.ok) throw new Error("Pagina nu a putut fi mutat\u0103 \xEEn Drafturi.");
            const draftSlug = typeof values.slug === "string" ? values.slug : "";
            if (draftSlug && typeof window !== "undefined") {
              window.setTimeout(() => {
                window.location.href = `/admin/index.html#/collections/edit/drafts/${encodeURIComponent(draftSlug)}`;
              }, 1500);
            }
            return values;
          }
        }
      },
      {
        name: "drafts",
        label: "Drafturi",
        path: "content/drafts/pages",
        format: "mdx",
        fields: draftPageFields,
        ui: {
          router: ({ document: document2 }) => `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/preview-link/${encodeURIComponent(document2._sys.filename)}`,
          beforeSubmit: async ({ values }) => {
            if (values.published !== true) return values;
            const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
            const response = await fetch(`${siteUrl}/api/publish-draft`, {
              method: "POST",
              credentials: "include",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(values)
            });
            if (!response.ok) throw new Error("Draftul nu a putut fi publicat.");
            const publishedSlug = typeof values.slug === "string" ? values.slug : "";
            if (publishedSlug && typeof window !== "undefined") {
              window.setTimeout(() => {
                window.location.href = `/admin/index.html#/collections/edit/pages/${encodeURIComponent(publishedSlug)}`;
              }, 1500);
            }
            return values;
          }
        }
      },
      {
        name: "forms",
        label: "Formulare",
        path: "content/forms",
        format: "json",
        fields: [
          { type: "string", name: "name", label: "Nume formular", isTitle: true, required: true },
          { type: "string", name: "recipient", label: "Email destinatar", required: true },
          { type: "string", name: "subject", label: "Subiect email" },
          { type: "string", name: "mailgunDomain", label: "Mailgun domain" },
          { type: "string", name: "mailgunApiUrl", label: "Mailgun API URL" },
          {
            type: "object",
            name: "fields",
            label: "C\xE2mpuri formular",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.label }) },
            fields: [
              { type: "string", name: "name", label: "Nume tehnic", required: true },
              { type: "string", name: "label", label: "Etichet\u0103", required: true },
              { type: "string", name: "type", label: "Tip (text/email/textarea)" },
              { type: "boolean", name: "required", label: "Obligatoriu" }
            ]
          }
        ]
      },
      {
        name: "posts",
        label: "Articole",
        path: "content/posts",
        format: "mdx",
        fields: [
          { type: "string", name: "viewAction", label: "Vizualizare", ui: { component: ViewArticleField } },
          {
            type: "string",
            name: "title",
            label: "Titlu",
            isTitle: true,
            required: true
          },
          {
            type: "string",
            name: "excerpt",
            label: "Excerpt"
          },
          {
            type: "datetime",
            name: "date",
            label: "Data"
          },
          {
            type: "image",
            name: "image",
            label: "Imagine"
          },
          {
            type: "string",
            name: "category",
            label: "Categorie"
          },
          {
            type: "boolean",
            name: "published",
            label: "Publicat",
            ui: { component: PublishedPageField }
          },
          {
            type: "rich-text",
            name: "body",
            label: "Con\u021Binut",
            isBody: true
          }
        ]
      }
    ]
  }
});
export {
  config_default as default
};

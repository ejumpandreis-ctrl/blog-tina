import { defineConfig, LocalAuthProvider } from "tinacms";
import { draftPageFields, pageFields } from "./page-fields";
import ViewArticleField from "./view-article-field";
import ViewPageField from "./view-page-field";
import { PublishedPageField } from "./published-field";

export default defineConfig({
  branch: "main",
  contentApiUrlOverride: "/api/tina/gql",
  authProvider: new LocalAuthProvider(),
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  media: {
    tina: {
      publicFolder: "public",
      mediaRoot: "uploads",
    },
  },
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  schema: {
    collections: [
      {
        name: "settings",
        label: "Setări site",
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
                  { type: "string", name: "label", label: "Etichetă", required: true },
                  { type: "string", name: "href", label: "Link", required: true },
                ],
              },
            ],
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
                  { type: "string", name: "label", label: "Etichetă" },
                  { type: "string", name: "href", label: "Link" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "pages",
        label: "Pagini",
        path: "content/pages",
        format: "mdx",
        fields: [{ type: "string", name: "viewAction", label: "Vizualizare", ui: { component: ViewPageField } }, ...pageFields],
        ui: {
          router: ({ document }) => `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/${encodeURIComponent(document._sys.filename)}`,
          beforeSubmit: async ({ values }) => {
            if (values.published !== false) return values;
            const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
            const response = await fetch(`${siteUrl}/api/unpublish-page`, {
              method: "POST",
              credentials: "include",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(values),
            });
            if (!response.ok) throw new Error("Pagina nu a putut fi mutată în Drafturi.");
            const draftSlug = typeof values.slug === "string" ? values.slug : "";
            if (draftSlug && typeof window !== "undefined") {
              window.setTimeout(() => {
                window.location.href = `/admin/index.html#/collections/edit/drafts/${encodeURIComponent(draftSlug)}`;
              }, 1500);
            }
            return values;
          },
        },
      },
      {
        name: "drafts",
        label: "Drafturi",
        path: "content/drafts/pages",
        format: "mdx",
        fields: draftPageFields,
        ui: {
          router: ({ document }) => `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/preview-link/${encodeURIComponent(document._sys.filename)}`,
          beforeSubmit: async ({ values }) => {
            if (values.published !== true) return values;
            const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
            const response = await fetch(`${siteUrl}/api/publish-draft`, {
              method: "POST",
              credentials: "include",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(values),
            });
            if (!response.ok) throw new Error("Draftul nu a putut fi publicat.");
            const publishedSlug = typeof values.slug === "string" ? values.slug : "";
            if (publishedSlug && typeof window !== "undefined") {
              window.setTimeout(() => {
                window.location.href = `/admin/index.html#/collections/edit/pages/${encodeURIComponent(publishedSlug)}`;
              }, 1500);
            }
            return values;
          },
        },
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
            label: "Câmpuri formular",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.label }) },
            fields: [
              { type: "string", name: "name", label: "Nume tehnic", required: true },
              { type: "string", name: "label", label: "Etichetă", required: true },
              { type: "string", name: "type", label: "Tip (text/email/textarea)" },
              { type: "boolean", name: "required", label: "Obligatoriu" },
            ],
          },
        ],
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
            required: true,
          },
          {
            type: "string",
            name: "excerpt",
            label: "Excerpt",
          },
          {
            type: "datetime",
            name: "date",
            label: "Data",
          },
          {
            type: "image",
            name: "image",
            label: "Imagine",
          },
          {
            type: "string",
            name: "category",
            label: "Categorie",
          },
          {
            type: "boolean",
            name: "published",
            label: "Publicat",
            ui: { component: PublishedPageField as any },
          },
          {
            type: "rich-text",
            name: "body",
            label: "Conținut",
            isBody: true,
          },
        ],
      },
    ],
  },
});
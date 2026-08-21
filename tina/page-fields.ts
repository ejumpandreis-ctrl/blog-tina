import PreviewButtonField from "./preview-button-field";
import { DraftPublishedField, PublishedPageField } from "./published-field";

const pageTemplates = [
  {
    name: "banner",
    label: "Banner",
    fields: [
      { type: "string", name: "eyebrow", label: "Text mic" },
      { type: "string", name: "title", label: "Titlu", required: true },
      { type: "string", name: "text", label: "Text" },
      { type: "image", name: "image", label: "Imagine" },
      { type: "string", name: "buttonLabel", label: "Text buton" },
      { type: "string", name: "buttonLink", label: "Link buton" },
    ],
  },
  {
    name: "columns",
    label: "Coloane",
    fields: [
      { type: "string", name: "title", label: "Titlu secțiune", required: true },
      { type: "number", name: "columns", label: "Număr coloane" },
      {
        type: "object",
        name: "items",
        label: "Elemente",
        list: true,
        ui: { itemProps: (item: { title?: string }) => ({ label: item?.title }) },
        fields: [
          { type: "string", name: "title", label: "Titlu" },
          { type: "string", name: "text", label: "Text" },
          { type: "image", name: "image", label: "Imagine" },
          { type: "string", name: "linkLabel", label: "Text link" },
          { type: "string", name: "link", label: "Link" },
        ],
      },
    ],
  },
  {
    name: "slider",
    label: "Slider Swiper",
    fields: [
      { type: "string", name: "title", label: "Titlu secțiune", required: true },
      {
        type: "object",
        name: "slides",
        label: "Slide-uri",
        list: true,
        ui: { itemProps: (item: { title?: string }) => ({ label: item?.title }) },
        fields: [
          { type: "string", name: "title", label: "Titlu" },
          { type: "string", name: "text", label: "Text" },
          { type: "image", name: "image", label: "Imagine" },
          { type: "string", name: "link", label: "Link" },
        ],
      },
    ],
  },
  {
    name: "contactForm",
    label: "Formular contact",
    fields: [
      { type: "string", name: "title", label: "Titlu", required: true },
      { type: "string", name: "intro", label: "Introducere" },
      { type: "string", name: "form", label: "Slug formular", required: true },
    ],
  },
  {
    name: "richText",
    label: "Text bogat",
    fields: [{ type: "rich-text", name: "content", label: "Conținut" }],
  },
];

const sharedPageFields: any[] = [
  { type: "string", name: "title", label: "Titlu", isTitle: true, required: true },
  { type: "string", name: "slug", label: "Slug", required: true },
  { type: "string", name: "excerpt", label: "Descriere" },
  {
    type: "object",
    name: "blocks",
    label: "Secțiuni pagină",
    list: true,
    ui: { visualSelector: true },
    templates: pageTemplates,
  },
  { type: "rich-text", name: "body", label: "Conținut", isBody: true },
];

export const pageFields = [
  sharedPageFields[0],
  sharedPageFields[1],
  { type: "boolean", name: "published", label: "Publicat", ui: { component: PublishedPageField } },
  ...sharedPageFields.slice(2),
];
export const draftPageFields = [
  { type: "string", name: "previewAction", label: "Preview", ui: { component: PreviewButtonField } },
  sharedPageFields[0],
  sharedPageFields[1],
  { type: "boolean", name: "published", label: "Publicat", ui: { component: DraftPublishedField } },
  ...sharedPageFields.slice(2),
];

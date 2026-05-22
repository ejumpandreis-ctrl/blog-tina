// tina/config.ts
import { defineConfig } from "tinacms";
var config_default = defineConfig({
  branch: "main",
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
        name: "posts",
        label: "Articole",
        path: "content/posts",
        format: "mdx",
        fields: [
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

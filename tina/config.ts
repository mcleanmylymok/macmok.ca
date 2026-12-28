import { defineConfig, type Collection } from "tinacms";

export default defineConfig({
  branch: process.env.TINA_BRANCH || "main",
  clientId: process.env.TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
   
      {
        name: "categories",
        label: "Categories",
        path: "src/content/categories",
        format: "mdx",
        fields: [
          { type: "string", name: "name", label: "Name", isTitle: true, required: true },
          {
            type: "string",
            name: "description",
            label: "Description",
            ui: { component: "textarea" },
          },
        ],
      },
      {
        name: "mediums",
        label: "Mediums",
        path: "src/content/mediums",
        format: "mdx",
        fields: [
          { type: "string", name: "name", label: "Name", isTitle: true, required: true },
          {
            type: "string",
            name: "description",
            label: "Description",
            ui: { component: "textarea" },
          },
        ],
      },
      {
        name: "tidbits",
        label: "Tidbits",
        path: "src/content/tidbits",
        format: "mdx",
        fields: [
          { type: "string", name: "title", label: "Title", isTitle: true, required: true },
          {
            type: "reference",
            name: "medium",
            label: "Medium",
            collections: ["mediums"],
            required: true,
          },
          {
            type: "object",
            name: "categories",
            label: "Categories",
            list: true,
            ui: {
              max: 3,
              itemProps: (item) => ({
                label: item?.category ? item.category : "New Category",
              }),
            },
            fields: [
              {
                type: "reference",
                name: "category",
                label: "Category",
                collections: ["categories"],
                required: true,
              },
            ],
          },
          { type: "reference", name: "author", label: "Author", collections: ["authors"] },
          { type: "datetime", name: "pubDate", label: "Publish Date", required: true },
          { type: "string", name: "tags", label: "Tags", list: true, ui: { component: "tags" } },
          { type: "string", name: "lede", label: "Lede", ui: { component: "textarea" } },
          { type: "rich-text", name: "body", label: "Body", isBody: true },
        ],
      },
      {
        name: "series",
        label: "Series",
        path: "src/content/series",
        format: "mdx",
        fields: [
          {type: "string", name: "title", label: "Series Title", required: true},
          {type: "rich-text", name: "description", label: "Description", required: true}
        ]
      },
      {
        name: "articles",
        label: "Articles",
        path: "src/content/articles",
        format: "mdx",
        fields: [
          { type: "string", name: "title", label: "Title", isTitle: true, required: true },
          { type: "reference", name: "author", label: "Author", collections: ["authors"] },
          {type: "reference", name: "series", label: "Series", collections: ["series"]},
          { type: "image", name: "featured_img", label: "Featured Image" },
          { type: "string", name: "lede", label: "Lede", ui: { component: "textarea" } },
          { type: "datetime", name: "date", label: "Date", required: true, u: {timeFormat: "HH:mm"} },
          {
            type: "object",
            name: "categories",
            label: "Categories",
            list: true,
            ui: {
              max: 3,
              itemProps: (item) => ({
                label: item?.category ? item.category : "New Category",
              }),
            },
            fields: [
              {
                type: "reference",
                name: "category",
                label: "Category",
                collections: ["categories"],
                required: true,
              },
            ],
          },
          { type: "boolean", name: "shootToSubstack", label: "Shoot to Substack drafts" , ui: { component: "toggle", toggleLabels: true },},
          { type: "rich-text", name: "body", label: "Body", isBody: true },
        ],
      },
      {
        name: "projects",
        label: "Projects + Products",
        path: "src/content/projects",
        format: "mdx",
        fields: [
          { type: "string", name: "title", label: "Title", isTitle: true, required: true },
          {
            type: "reference",
            name: "creator",
            label: "Creator",
            collections: ["authors"],
            required: true,
          },
          {
            type: "object",
            name: "mediums",
            label: "Mediums",
            list: true,
            ui: {
              max: 2,
              itemProps: (item) => ({
                label: item?.medium ? item.medium : "New Medium",
              }),
            },
            fields: [
              {
                type: "reference",
                name: "medium",
                label: "Medium",
                collections: ["mediums"],
                required: true,
              },
            ],
          },
        {
          type: "string",
          name: "link",
          label: "Link",
          required: true,
        },
          {
            type: "image",
            name: "featuredImg",
            label: "Featured Image",
            required: true,
          },
          {
            type: "object",
            name: "categories",
            label: "Categories",
            list: true,
            ui: {
              max: 3,
              itemProps: (item) => ({
                label: item?.category ? item.category : "New Category",
              }),
            },
            fields: [
              {
                type: "reference",
                name: "category",
                label: "Category",
                collections: ["categories"],
                required: true,
              },
            ],
          },
          { type: "rich-text", name: "body", label: "Readme File", isBody: true },
        ],
      },
      {
        name: "authors",
        label: "Authors",
        path: "src/content/authors",
        format: "mdx",
        fields: [
          { type: "string", name: "name", label: "Full Name", isTitle: true, required: true },
          { type: "string", name: "email", label: "Email Address" },
          { type: "image", name: "avatar", label: "Avatar" },
          { type: "string", name: "bio", label: "Bio", ui: { component: "textarea" } },
        ],
      },
    ] as Collection[],
  },
});

import { glob } from "astro/loaders";
import { defineCollection, reference, z } from "astro:content";

// article
const articles = defineCollection({
  loader: glob({
    base: "src/content/articles",
    pattern: "**/*.mdx",
  }),
  schema: z.object({
    title: z.string(),
    lede: z.string().optional(),
    featured_img: z.string(),
    date: z.coerce.date(),
    categories: z
      .array(z.object({ category: reference("categories") }))
      .max(3)
      .default([]),
    author: reference("authors").optional(),
    series: reference("series").optional(),
    shootToSubstack: z.boolean().optional(),
  }),
});
// series
const series = defineCollection({
  loader: glob({
    base: "src/content/series",
    pattern: "**/*.mdx"
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  })
});
// categories 
const categories = defineCollection({
  loader: glob({
    base: "src/content/categories",
    pattern: "**/*.mdx",
  }),
  schema: z.object({
    name: z.string(),
    description: z.string().optional(),
  }),
});

const mediums = defineCollection({
  loader: glob({
    base: "src/content/mediums",
    pattern: "**/*.mdx",
  }),
  schema: z.object({
    name: z.string(),
    description: z.string().optional(),
  }),
});

// tidbits
const tidbits = defineCollection({
  loader: glob({
    base: "src/content/tidbits",
    pattern: "**/*.mdx",
  }),
  schema: z.object({
    title: z.string(),
    medium: reference("mediums"),
    categories: z
      .array(z.object({ category: reference("categories") }))
      .max(3)
      .default([]),
    author: reference("authors").optional(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).optional(),
    lede: z.string().optional(),
  }),
});

// authors
const authors = defineCollection({
  loader: glob({
    base: "src/content/authors",
    pattern: "**/*.mdx",
  }),
  schema: z.object({
    name: z.string(),
    bio: z.string().optional(),
    avatar: z.string().optional(),
    email: z.string().email().optional(),
  }),
});

// projects
const projects = defineCollection({
  loader: glob({
    base: "src/content/projects",
    pattern: "**/*.mdx",
  }),

  schema: z.object({
    title: z.string(),
    creator: reference("authors"),
    mediums: z
      .array(z.object({ medium: reference("mediums") }))
      .min(1)
      .max(2),
    featuredImg: z.string(),
    link: z.string(),
    categories: z
      .array(z.object({ category: reference("categories") }))
      .max(3)
      .default([]),
  }),
});

export const collections = {
  articles,
  authors,
  categories,
  series,
  mediums,
  tidbits,
  projects,
};

# Content Categories and Mediums

Categories and mediums are content collections, not separate post collections.
Add entries as MDX files:

- Categories: `src/content/categories/`
- Mediums: `src/content/mediums/`
- Tidbits: `src/content/tidbits/`

For example, `src/content/mediums/video.mdx` can define a new medium:

```mdx
---
name: Video
description: Video production and editing.
---
```

Register new taxonomy collections in both `src/content.config.ts` and
`tina/config.ts`. Tidbits all use the same schema and collection; set their
`medium` frontmatter to the medium entry ID:

```mdx
---
title: Example Tidbit
medium: video
pubDate: 2026-01-01
lede: A short introduction.
tags: ["example"]
---

Tidbit content.
```

The medium pages and tidbit listings are generated from these collections.
There is no per-medium post collection or route map to update.

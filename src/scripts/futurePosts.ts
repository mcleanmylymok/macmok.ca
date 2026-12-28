import { getCollection } from "astro:content";

export const getPublishedArticles = () =>
  getCollection("articles", ({ data }) => data.date.valueOf() <= Date.now());
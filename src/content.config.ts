import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const tinTuc = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/tin-tuc" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { "tin-tuc": tinTuc };

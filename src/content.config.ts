import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const news = defineCollection({
  loader: glob({ pattern: "./*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    dateModified: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    playerSlug: z.string(),
    sourceName: z.string().optional(),
    sourceUrl: z.string().url().optional(),
    category: z.string().default("News"),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    ogImage: z.string().optional(),
    directAnswer: z.string().optional(),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string()
        })
      )
      .optional(),
    comparison: z
      .object({
        caption: z.string().optional(),
        columns: z.array(z.string()),
        rows: z.array(z.array(z.string()))
      })
      .optional()
  })
});

export const collections = { news };

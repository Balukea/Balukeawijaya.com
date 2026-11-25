import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const news = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/news' }),
  schema: z.object({
    lang: z.enum(['id', 'en']),
    pairId: z.string(),
    urlSlug: z.string(),
    title: z.string(),
    subtitle: z.string(),
    description: z.string(),
    practiceArea: z.string(),
    practiceId: z.string(),
    publishedAt: z.coerce.date(),
    author: z.string(),
    authorRole: z.string(),
    readingTime: z.string(),
    tags: z.array(z.string()),
  }),
});

export const collections = { news };

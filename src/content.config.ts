import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const langSchema = z.enum(['zh-cn', 'zh-tw', 'en']).default('zh-cn');

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string(),
    author: z.string().default('真光福传编辑部'),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    lang: langSchema,
  }),
});

const saints = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/saints' }),
  schema: z.object({
    name: z.string(),
    latinName: z.string(),
    feastDay: z.string(),
    era: z.string(),
    patronage: z.string(),
    quote: z.string(),
    summary: z.string(),
    order: z.number().default(10),
    lang: langSchema,
  }),
});

export const collections = { articles, saints };

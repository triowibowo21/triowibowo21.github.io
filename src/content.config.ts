import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project. Astro checks these fields at build time.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      finding: z.string(),
      category: z.enum(['Machine Learning', 'Data Analysis', 'Dashboard']),
      date: z.coerce.date(),
      tools: z.array(z.string()),
      cover: image(),
      featured: z.boolean().default(false),
      links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
    }),
});

export const collections = { projects };

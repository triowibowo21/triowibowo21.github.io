import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per project: index.md plus its images. Astro checks these fields at build time.
const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      finding: z.string(),
      category: z.enum(['Machine Learning', 'Data Analysis', 'Dashboard']),
      date: z.coerce.date(),
      tools: z.array(z.string()),
      cover: image(),
      featured: z.boolean().default(false),
      // Fill this in to list the project on the Visualizations page.
      dashboard: z
        .object({
          tool: z.string(),
          cover: image(),
          link: z.url(),
          // Without this, the page shows the cover image instead.
          embed: z
            .object({
              src: z.url(),
              width: z.number(),
              height: z.number(),
              phone: z.object({ src: z.url(), height: z.number() }).optional(),
            })
            .optional(),
        })
        .optional(),
      links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
    }),
});

export const collections = { projects };

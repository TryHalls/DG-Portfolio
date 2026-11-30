import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const trabajos = defineCollection({
  loader: glob({ base: './src/content/trabajos', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    type: z.string(),
    discipline: z.string(),
  }),
});

export const collections = { trabajos };

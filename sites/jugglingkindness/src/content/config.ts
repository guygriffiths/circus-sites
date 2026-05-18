import { defineCollection, z } from 'astro:content';

const home = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    eyebrow: z.string(),
    heading_line_1: z.string(),
    heading_line_2: z.string(),
    subtitle: z.string(),
    badge_text: z.string(),
  }),
});

export const collections = { home };

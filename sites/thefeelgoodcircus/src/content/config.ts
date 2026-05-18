import { defineCollection, z } from 'astro:content';

const home = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    intro: z.string(),
    body: z.string(),
    offering_1: z.string(),
    offering_2: z.string(),
    offering_3: z.string(),
    email: z.string(),
    facebook_url: z.string(),
    instagram_url: z.string(),
    footer_text: z.string(),
  }),
});

export const collections = { home };

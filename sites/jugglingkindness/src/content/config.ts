import { defineCollection, z } from 'astro:content';

const home = defineCollection({
  type: 'content',
  schema: z.object({
    manifesto_heading: z.string(),
    manifesto_intro: z.string(),
    manifesto_body: z.string(),
    manifesto_cta_label: z.string(),
    manifesto_cta_url: z.string(),
  }),
});

const workshops = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    what_happens_heading: z.string(),
    what_happens_body: z.string(),
    who_for_heading: z.string(),
    who_for_body: z.string(),
    image_alt: z.string(),
    cta_heading: z.string(),
    cta_body: z.string(),
    cta_label: z.string(),
    cta_url: z.string(),
  }),
});

const contact = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    email: z.string(),
  }),
});

const reading = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    author: z.string().optional(),
    type: z.enum(['book', 'link', 'article']),
    url: z.string().optional(),
    description: z.string(),
  }),
});

const downloads = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    file: z.string(),
  }),
});

export const collections = { home, workshops, contact, reading, downloads };

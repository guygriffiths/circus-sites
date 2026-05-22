import { defineCollection, z } from 'astro:content';

const home = defineCollection({
  type: 'content',
  schema: z.object({
    hero_heading: z.string(),
    hero_subheading: z.string(),
    hero_cta_label: z.string(),
    hero_cta_url: z.string(),
    about_teaser: z.string(),
    about_cta_label: z.string(),
    about_cta_url: z.string(),
  }),
});

const about = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    photo_alt: z.string(),
    intro: z.string(),
    body: z.string(),
    values_heading: z.string(),
    values: z.array(z.string()),
  }),
});

const sessions = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    session_image_alt: z.string(),
    one_off_title: z.string(),
    one_off_body: z.string(),
    one_off_cta: z.string(),
    course_title: z.string(),
    course_body: z.string(),
    course_cta: z.string(),
    contact_url: z.string(),
  }),
});

const contact = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    email: z.string(),
    facebook_url: z.string(),
    instagram_url: z.string(),
    facebook_label: z.string(),
    instagram_label: z.string(),
  }),
});

export const collections = { home, about, sessions, contact };

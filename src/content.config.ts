import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writeups = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writeups' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    description: z.string().optional(),
    tags: z.array(z.string()).default([]),
    info: z.record(z.string(), z.coerce.string()).optional(),
    /** Pixel-Bild über dem Beitrag, erscheint auch in Link-Vorschauen */
    cover: z.object({ src: image(), alt: z.string() }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writeups };

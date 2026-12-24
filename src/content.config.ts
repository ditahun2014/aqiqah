import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    judul: z.string(),
    ringkasan: z.string(),
    tanggal: z.coerce.date(),
    kategori: z.string(),
  }),
});

export const collections = { blog };

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.string(),
    verified: z.string(),
    kind: z.enum(['pricing', 'comparison', 'analysis']),
  }),
});

export const collections = { posts };

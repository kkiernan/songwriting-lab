import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        artist: z.string().optional(),
        song: z.string().optional(),
        category: z.string().optional(),
        techniques: z.array(z.string()).default([]),
        difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']).optional(),
        instrument: z.string().optional(),
      }),
    }),
  }),
};

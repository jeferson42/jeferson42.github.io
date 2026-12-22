import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projetos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projetos' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    tecnologias: z.array(z.string()),
    repositorio: z.url(),
    ordem: z.number(),
  }),
});

export const collections = { projetos };

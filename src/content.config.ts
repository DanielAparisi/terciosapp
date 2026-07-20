import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const players = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/players' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.enum(['Portero', 'Defensa', 'MedioCentro', 'Delantero', 'Presidente']),
      photo: image(),
      stats: z.object({
        partidos: z.number().int().min(0),
        goles: z.number().int().min(0),
        asistencias: z.number().int().min(0),
        amarillas: z.number().int().min(0),
        rojas: z.number().int().min(0),
      }),
    }),
});

export const collections = { players };

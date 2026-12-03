import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const trabajos = defineCollection({
  loader: glob({ base: './src/content/trabajos', pattern: '*.md' }),
  // Every public medium is declared here by a case file, with its text alternative.
  schema: ({ image }) => {
    const pieza = z.discriminatedUnion('tipo', [
      z.object({
        tipo: z.literal('imagen'),
        archivo: image(),
        alt: z.string().min(1),
        pie: z.string(),
        // Storyboard row: the home chapter and the case page read the same data.
        plano: z.object({ numero: z.string(), tiempo: z.string(), voz: z.string(), pantalla: z.string(), encuadre: z.string() }).optional(),
      }),
      // Audio and video are named relative to src/assets/trabajos/.
      z.object({ tipo: z.literal('video'), archivo: z.string(), poster: image(), alt: z.string().min(1), pie: z.string() }),
      z.object({ tipo: z.literal('audio'), archivo: z.string(), alt: z.string().min(1), pie: z.string() }),
    ]);
    return z.object({
      title: z.string(),
      summary: z.string(),
      type: z.string(),
      discipline: z.string(),
      contexto: z.string(),
      reto: z.string().optional(),
      contribucion: z.string(),
      entregables: z.array(z.string()).min(1),
      // Empty when no course document supports a statement.
      aprendizajes: z.array(z.string()).default([]),
      creditos: z.array(z.string()).min(1),
      medios: z.array(z.object({
        titulo: z.string(),
        ancla: z.string().optional(),
        texto: z.string().optional(),
        piezas: z.array(pieza).min(1),
      })).default([]),
    });
  },
});

export const collections = { trabajos };

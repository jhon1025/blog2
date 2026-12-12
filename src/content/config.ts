import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    categories: z.array(z.string()).default(['others']),
    tags: z.array(z.string()).default(['others']),
    authors: z.array(z.string()).default(['Jhon Murcia']),
    // Título para Google, si debe ser distinto del título del artículo.
    metaTitle: z.string().optional(),
    // Video de YouTube del que nace el artículo (genera el schema VideoObject).
    video: z
      .object({
        id: z.string(),
        title: z.string(),
        description: z.string(),
        uploadDate: z.coerce.date(),
        duration: z.string(),
      })
      .optional(),
    // Preguntas frecuentes (se muestran al final y generan el schema FAQPage).
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

export const collections = { blog };

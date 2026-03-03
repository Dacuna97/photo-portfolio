import { defineCollection, z } from 'astro:content';

const photos = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        alt: z.string(),
        description: z.string().optional(),
        image: image().optional(),
        cloudinaryPublicId: z.string().optional(),
        category: z.string().optional(),
        orientation: z.enum(['horizontal', 'vertical']).optional(),
        featured: z.boolean().default(false),
        location: z.string().optional(),
        shotAt: z.string().optional(),
        order: z.number().default(0)
      })
      .refine((data) => Boolean(data.image || data.cloudinaryPublicId), {
        message: 'Provide either image or cloudinaryPublicId.'
      })
});

const books = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      locale: z.enum(['en', 'es']).default('en'),
      translationKey: z.string(),
      title: z.string(),
      status: z.enum(['published', 'upcoming']),
      year: z.number(),
      description: z.string(),
      publisher: z.string().optional(),
      link: z.string().url().optional(),
      cover: image().optional(),
      coverCloudinaryPublicId: z.string().optional(),
      gallery: z.array(image()).default([]),
      galleryCloudinaryPublicIds: z.array(z.string()).default([]),
      order: z.number().default(0)
    })
});

export const collections = {
  photos,
  books
};

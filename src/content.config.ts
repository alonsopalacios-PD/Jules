import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const propertyCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.json', base: "./src/content/properties" }),
  schema: z.object({
    title: z.string(),
    location: z.string(),
    tagline: z.string(),
    heroImage: z.string(),
    description: z.string(),
    specs: z.array(z.object({
      label: z.string(),
      value: z.string()
    })),
    gallery: z.array(z.string()),
    features: z.array(z.object({
      title: z.string(),
      items: z.array(z.string())
    })),
    coordinates: z.string().optional(),
  }),
});

const selectionCollection = defineCollection({
    loader: glob({ pattern: '**/[^_]*.json', base: "./src/content/selections" }),
    schema: z.object({
        clientName: z.string(),
        date: z.string(),
        properties: z.array(z.string()), // IDs of properties
    })
})

export const collections = {
  'properties': propertyCollection,
  'selections': selectionCollection,
};

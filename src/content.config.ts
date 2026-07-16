import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
	loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/data/projects' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		status: z.string(),
		technologies: z.array(z.string()).default([]),
		repository: z.string().url().optional(),
		featured: z.boolean().default(false),
	}),
});

export const collections = { projects };

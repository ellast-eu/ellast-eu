import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/**
 * Fiches projets : une page détaillée par projet, avec démo intégrée si besoin.
 * Un fichier .md par projet dans src/content/projets/ ; le nom du fichier donne l'adresse
 * (kotoba-dojo.md → /projets/kotoba-dojo/).
 */
const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Nom exact du dépôt GitHub public, s'il existe : la fiche remplace alors sa ligne dans la liste
    repo: z.string().optional(),
    // Démo : fichier placé dans public/demos/ (ex. /demos/kotoba-dojo.html) ou adresse externe
    demo: z.string().optional(),
    status: z.enum(['actif', 'en pause', 'archivé']).default('actif'),
    stack: z.array(z.string()).default([]),
    // Ordre d'affichage : le plus petit en premier
    order: z.number().default(100),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projets };

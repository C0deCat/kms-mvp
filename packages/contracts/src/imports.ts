import { z } from 'zod';

/** A Notion export read and held for review. Nothing is written to the workspace yet. */
export const importPreview = z.object({
  id: z.string(),
  archive: z.string(),
  destination: z.object({ id: z.string(), name: z.string() }),
  counts: z.object({ pages: z.number(), databases: z.number(), files: z.number() }),
  databases: z.array(
    z.object({
      name: z.string(),
      records: z.number(),
      fields: z.array(
        z.object({
          key: z.string(),
          field: z.string(),
          type: z.string(),
          value: z.string(),
          options: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
          hint: z.string().optional(),
        }),
      ),
    }),
  ),
  skipped: z.array(z.object({ item: z.string(), reason: z.string() })),
});

export const importStart = z.object({
  preview: z.string(),
  /** Field key to the chosen KMS type, or «text». */
  mappings: z.record(z.string(), z.string()),
});

export const importCounts = z.object({
  pages: z.number(),
  databases: z.number(),
  files: z.number(),
});

export const importJob = z.object({
  id: z.string(),
  archive: z.string(),
  destination: z.object({ id: z.string(), name: z.string() }),
  status: z.enum(['running', 'done', 'stopped']),
  total: importCounts,
  transferred: importCounts,
  skipped: z.array(z.object({ item: z.string(), reason: z.string() })),
  /** The item the import stopped on. */
  stoppedAt: z.string().optional(),
  checks: z.array(
    z.object({
      label: z.string(),
      description: z.string(),
      link: z.string(),
      href: z.string(),
      icon: z.string().optional(),
    }),
  ),
});

export type ImportPreview = z.infer<typeof importPreview>;
export type ImportJob = z.infer<typeof importJob>;

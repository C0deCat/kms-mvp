import { z } from 'zod';

export const resultType = z.enum(['pages', 'databases', 'pdf', 'audio', 'boards', 'references']);
export const fragmentComment = z.object({
  id: z.string(),
  author: z.string(),
  audience: z.enum(['private', 'group']),
  text: z.string(),
  page: z.number().int().positive(),
  fragment: z.string(),
});
export const newFragmentComment = fragmentComment
  .pick({ id: true, audience: true, page: true, fragment: true })
  .extend({ text: z.string().trim().min(1).max(4000) });
export const searchHit = z.object({
  id: z.string(),
  type: resultType,
  title: z.string(),
  source: z.string().optional(),
  uploadedFile: z
    .object({ folder: z.string(), kind: z.enum(['document', 'image', 'audio']) })
    .optional(),
  excerpt: z.string(),
  match: z.enum(['exact', 'semantic', 'crossLanguage']),
  mark: z.string().optional(),
  lang: z.enum(['en', 'ru']).optional(),
  tag: z.string().optional(),
  /** Service mode (ADR 0074): every tag of the fragment, the PDF book and the page or record it opens. */
  tags: z.array(z.string()).optional(),
  book: z.string().optional(),
  material: z.string().optional(),
  /** Cosine similarity to the query, when the model ranked the fragment. */
  score: z.number().optional(),
  page: z.number().optional(),
  citations: z
    .array(z.object({ page: z.string(), block: z.string(), title: z.string() }))
    .optional(),
  replacedBy: z.string().optional(),
  replaces: z.string().optional(),
  replacement: z
    .object({
      target: z.string(),
      page: z.number().optional(),
      mark: z.string(),
      kind: z.enum(['pdf', 'reference']),
    })
    .optional(),
  houseRule: z.boolean().optional(),
  comments: z.array(fragmentComment).optional(),
  url: z.url().optional(),
  text: z.string().optional(),
});
export const searchResponse = z.object({
  results: z.array(searchHit),
  suggested: z.string().optional(),
  ai: z.enum(['available', 'missing', 'failed']),
  /** Why semantic search is off, so the notice can name the recovery step (PW4-08). */
  aiReason: z.enum(['not-configured', 'unreachable', 'timeout', 'error', 'index-stale']).optional(),
  references: z.boolean(),
});
export const referenceResults = z.array(searchHit);
export const searchAccess = z.object({
  pdfs: z.array(z.string()),
  files: z.array(z.string()).default([]),
});
export const pdfDocument = z.object({
  title: z.string(),
  pages: z.number().int().positive(),
  toc: z.array(
    z.object({
      title: z.string(),
      page: z.number().int().positive(),
      level: z.number().int().min(1).max(3),
    }),
  ),
  comments: z.array(fragmentComment),
});
export type ResultType = z.infer<typeof resultType>;
export type SearchHit = z.infer<typeof searchHit>;
export type SearchResponse = z.infer<typeof searchResponse>;
export type FragmentComment = z.infer<typeof fragmentComment>;
export type PdfDocument = z.infer<typeof pdfDocument>;

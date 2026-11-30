import { z } from 'zod';
import { affectedGroups } from './affected-groups';
import { altVerdicts } from './alt-text';
import { categories } from './category';
import { severities } from './severity';
import { principles } from './wcag';

export const boxSchema = z.object({
  x: z.number(),
  y: z.number(),
  width: z.number(),
  height: z.number(),
});

export const contrastDataSchema = z.object({
  foreground: z.string(),
  background: z.string(),
  ratio: z.number(),
  required: z.number(),
  fontSize: z.number(),
  fontWeight: z.number(),
});

export const issueNodeSchema = z.object({
  selector: z.string(),
  html: z.string(),
  fix: z.string().optional(),
  box: boxSchema.optional(),
  snapshot: z.string().optional(),
  contrast: contrastDataSchema.optional(),
});

export const issueSchema = z.object({
  ruleId: z.string(),
  severity: z.enum(severities),
  principle: z.enum(principles),
  category: z.enum(categories),
  criteria: z.array(z.string()),
  bestPractice: z.boolean(),
  groups: z.array(z.enum(affectedGroups)),
  title: z.object({ tr: z.string(), en: z.string() }),
  explanation: z.object({ tr: z.string(), en: z.string() }),
  example: z.string(),
  count: z.number().int().positive(),
  nodes: z.array(issueNodeSchema),
});

export const headingSchema = z.object({
  level: z.number().int().min(1).max(6),
  text: z.string(),
  selector: z.string(),
});

export const tabStopSchema = z.object({
  index: z.number().int(),
  selector: z.string(),
  role: z.string(),
  name: z.string(),
  box: boxSchema,
  fixed: z.boolean(),
  focusVisible: z.boolean(),
  positiveTabindex: z.boolean(),
});

export const keyboardSchema = z.object({
  stops: z.array(tabStopSchema),
  expectedCount: z.number().int(),
  reachedEnd: z.boolean(),
  trap: z.array(z.string()),
  jumps: z.array(z.object({ from: z.number().int(), to: z.number().int() })),
});

export const imageAuditSchema = z.object({
  selector: z.string(),
  source: z.string(),
  alt: z.string().nullable(),
  verdict: z.enum(altVerdicts),
  box: boxSchema,
});

export const scoreSchema = z.object({
  value: z.number().int().min(0).max(100),
  penalty: z.number(),
  byPrinciple: z.record(z.enum(principles), z.number().int().min(0).max(100)),
});

export const screenshotSchema = z.object({
  dataUrl: z.string(),
  width: z.number(),
  height: z.number(),
});

export const reportSchema = z.object({
  version: z.literal(1),
  id: z.string(),
  source: z.enum(['web', 'extension', 'cli']),
  url: z.string(),
  title: z.string(),
  language: z.string(),
  scannedAt: z.string(),
  durationMs: z.number(),
  engine: z.string(),
  score: scoreSchema,
  issues: z.array(issueSchema),
  passCount: z.number().int(),
  reviewCount: z.number().int(),
  headings: z.array(headingSchema),
  keyboard: keyboardSchema,
  images: z.array(imageAuditSchema),
  screenshot: screenshotSchema.optional(),
  partial: z.boolean(),
});

export type Box = z.infer<typeof boxSchema>;
export type ContrastData = z.infer<typeof contrastDataSchema>;
export type IssueNode = z.infer<typeof issueNodeSchema>;
export type Issue = z.infer<typeof issueSchema>;
export type Heading = z.infer<typeof headingSchema>;
export type TabStop = z.infer<typeof tabStopSchema>;
export type KeyboardAudit = z.infer<typeof keyboardSchema>;
export type ImageAudit = z.infer<typeof imageAuditSchema>;
export type Score = z.infer<typeof scoreSchema>;
export type Screenshot = z.infer<typeof screenshotSchema>;
export type Report = z.infer<typeof reportSchema>;

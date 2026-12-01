import {
  axeSummarySchema,
  calculateScore,
  classifyAlt,
  altRuleFor,
  collectIssues,
  headingSchema,
  imageAuditSchema,
  boxSchema,
  type LensFinding,
  type Report,
} from '@a11y-lens/core';
import { z } from 'zod';

export const rawAuditSchema = z.object({
  url: z.string(),
  title: z.string(),
  language: z.string(),
  durationMs: z.number(),
  axe: axeSummarySchema,
  headings: z.array(headingSchema),
  images: z.array(imageAuditSchema.omit({ verdict: true }).extend({ html: z.string() })),
  mouseOnly: z.array(z.object({ selector: z.string(), html: z.string(), box: boxSchema })),
});

export type RawAudit = z.infer<typeof rawAuditSchema>;

const altFinding = (raw: RawAudit, ruleId: string): LensFinding => ({
  ruleId,
  severity: ruleId === 'lens-alt-redundant' ? 'minor' : 'serious',
  nodes: raw.images
    .filter((image) => altRuleFor(classifyAlt(image.alt)) === ruleId)
    .map(({ selector, html, box }) => ({ selector, html, box })),
});

export const toReport = (raw: RawAudit, id: string, scannedAt: string): Report => {
  const issues = collectIssues(raw.axe.violations, [
    altFinding(raw, 'lens-alt-filename'),
    altFinding(raw, 'lens-alt-placeholder'),
    altFinding(raw, 'lens-alt-redundant'),
    { ruleId: 'lens-mouse-only', severity: 'critical', nodes: raw.mouseOnly },
  ]);
  return {
    version: 2,
    id,
    source: 'extension',
    url: raw.url,
    title: raw.title,
    language: raw.language,
    scannedAt,
    durationMs: raw.durationMs,
    engine: raw.axe.engine,
    score: calculateScore(issues),
    issues,
    passCount: raw.axe.passCount,
    reviewCount: raw.axe.reviewCount,
    headings: raw.headings,
    keyboard: { stops: [], expectedCount: 0, reachedEnd: true, trap: [], jumps: [] },
    images: raw.images.map(({ selector, source, alt, box }) => ({
      selector,
      source,
      alt,
      box,
      verdict: classifyAlt(alt),
    })),
    partial: true,
  };
};

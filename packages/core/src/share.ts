import lzString from 'lz-string';
import { z } from 'zod';
import type { Issue, Report } from './report';
import { reportSchema } from './report';
import { findRule } from './rules';
import { calculateScore } from './score';
import { principleOf } from './wcag';

const maximumEncodedLength = 60_000;
const maximumDecodedLength = 2_000_000;
const sharedNodesPerIssue = 3;
const sharedHtmlLength = 300;
const sharedListLength = 60;

const compactIssueSchema = z.object({
  r: z.string(),
  s: z.enum(['critical', 'serious', 'moderate', 'minor']),
  c: z.number().int().positive(),
  t: z.string().optional(),
  n: z.array(
    z.object({
      q: z.string(),
      h: z.string(),
      x: z.array(z.union([z.string(), z.number()])).optional(),
    }),
  ),
});

const compactSchema = z.object({
  v: z.literal(1),
  u: z.string(),
  t: z.string(),
  l: z.string(),
  d: z.string(),
  m: z.number(),
  e: z.string(),
  o: z.enum(['web', 'extension', 'cli']),
  p: z.number().int(),
  w: z.number().int(),
  i: z.array(compactIssueSchema),
  h: z.array(z.tuple([z.number().int().min(1).max(6), z.string()])),
});

type Compact = z.infer<typeof compactSchema>;

const clip = (text: string, length: number): string =>
  text.length > length ? `${text.slice(0, length - 1)}…` : text;

const toCompact = (report: Report): Compact => ({
  v: 1,
  u: report.url,
  t: clip(report.title, 120),
  l: report.language,
  d: report.scannedAt,
  m: report.durationMs,
  e: report.engine,
  o: report.source,
  p: report.passCount,
  w: report.reviewCount,
  i: report.issues.map((issue) => ({
    r: issue.ruleId,
    s: issue.severity,
    c: issue.count,
    ...(findRule(issue.ruleId) ? {} : { t: issue.title.en }),
    n: issue.nodes.slice(0, sharedNodesPerIssue).map((node) => ({
      q: clip(node.selector, sharedHtmlLength),
      h: clip(node.html, sharedHtmlLength),
      ...(node.contrast
        ? {
            x: [
              node.contrast.foreground,
              node.contrast.background,
              node.contrast.ratio,
              node.contrast.required,
              node.contrast.fontSize,
              node.contrast.fontWeight,
            ],
          }
        : {}),
    })),
  })),
  h: report.headings
    .slice(0, sharedListLength)
    .map((heading): [number, string] => [heading.level, clip(heading.text, 80)]),
});

const restoreContrast = (
  values: readonly (string | number)[] | undefined,
): Issue['nodes'][number]['contrast'] => {
  if (!values || values.length !== 6) return undefined;
  const [foreground, background, ...numbers] = values;
  const [ratio = 0, required = 0, fontSize = 0, fontWeight = 0] = numbers.map(Number);
  return {
    foreground: String(foreground),
    background: String(background),
    ratio,
    required,
    fontSize,
    fontWeight,
  };
};

const restoreIssue = (compact: Compact['i'][number]): Issue => {
  const rule = findRule(compact.r);
  const title = rule?.title ?? { tr: compact.t ?? compact.r, en: compact.t ?? compact.r };
  const criteria = [...(rule?.criteria ?? ['4.1.2'])];
  return {
    ruleId: compact.r,
    severity: compact.s,
    principle: principleOf(criteria),
    category: rule?.category ?? 'structure',
    criteria,
    bestPractice: rule?.bestPractice ?? false,
    groups: [...(rule?.groups ?? [])],
    title,
    explanation: rule?.explanation ?? title,
    example: rule?.example ?? '',
    count: compact.c,
    nodes: compact.n.map((node) => {
      const contrast = restoreContrast(node.x);
      return { selector: node.q, html: node.h, ...(contrast ? { contrast } : {}) };
    }),
  };
};

const fromCompact = (compact: Compact): Report => {
  const issues = compact.i.map(restoreIssue);
  return {
    version: 1,
    id: 'shared',
    source: compact.o,
    url: compact.u,
    title: compact.t,
    language: compact.l,
    scannedAt: compact.d,
    durationMs: compact.m,
    engine: compact.e,
    score: calculateScore(issues),
    issues,
    passCount: compact.p,
    reviewCount: compact.w,
    headings: compact.h.map(([level, text]) => ({ level, text, selector: '' })),
    keyboard: { stops: [], expectedCount: 0, reachedEnd: true, trap: [], jumps: [] },
    images: [],
    partial: true,
  };
};

export const encodeSharedReport = (report: Report): string =>
  lzString.compressToEncodedURIComponent(JSON.stringify(toCompact(report)));

export const decodeSharedReport = (encoded: string): Report | undefined => {
  if (encoded === '' || encoded.length > maximumEncodedLength) return undefined;
  try {
    const text = lzString.decompressFromEncodedURIComponent(encoded);
    if (!text || text.length > maximumDecodedLength) return undefined;
    const parsed = compactSchema.safeParse(JSON.parse(text));
    if (!parsed.success) return undefined;
    const restored = reportSchema.safeParse(fromCompact(parsed.data));
    return restored.success ? restored.data : undefined;
  } catch {
    return undefined;
  }
};

export const shareHashPrefix = '#r=';

export const toShareHash = (report: Report): string =>
  `${shareHashPrefix}${encodeSharedReport(report)}`;

export const fromShareHash = (hash: string): Report | undefined =>
  hash.startsWith(shareHashPrefix)
    ? decodeSharedReport(hash.slice(shareHashPrefix.length))
    : undefined;

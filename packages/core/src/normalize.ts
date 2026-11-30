import { z } from 'zod';
import { suggestMarkupFix } from './fix';
import type { ContrastData, Issue, IssueNode } from './report';
import { resolveRule } from './rules';
import { compareSeverity, severityFromImpact, type Severity } from './severity';
import { principleOf } from './wcag';

const axeCheckSchema = z.object({ data: z.unknown().optional() });

const axeNodeSchema = z.object({
  html: z.string(),
  target: z.array(z.union([z.string(), z.array(z.string())])),
  any: z.array(axeCheckSchema).default([]),
});

export const axeViolationSchema = z.object({
  id: z.string(),
  impact: z.string().nullish(),
  tags: z.array(z.string()),
  help: z.string(),
  description: z.string(),
  nodes: z.array(axeNodeSchema),
});

export const axeSummarySchema = z.object({
  violations: z.array(axeViolationSchema),
  passCount: z.number(),
  reviewCount: z.number(),
  engine: z.string(),
});

export type AxeSummary = z.infer<typeof axeSummarySchema>;
export type AxeViolation = z.infer<typeof axeViolationSchema>;

const axeContrastSchema = z.object({
  fgColor: z.string(),
  bgColor: z.string(),
  contrastRatio: z.number(),
  expectedContrastRatio: z.string(),
  fontSize: z.string(),
  fontWeight: z.string(),
});

const pixelsFrom = (fontSize: string): number => Number(/\(([\d.]+)px\)/.exec(fontSize)?.[1] ?? 16);

const weightFrom = (fontWeight: string): number => {
  if (fontWeight === 'bold') return 700;
  const weight = Number(fontWeight);
  return Number.isFinite(weight) ? weight : 400;
};

const readContrast = (node: AxeViolation['nodes'][number]): ContrastData | undefined => {
  for (const check of node.any) {
    const parsed = axeContrastSchema.safeParse(check.data);
    if (!parsed.success) continue;
    return {
      foreground: parsed.data.fgColor,
      background: parsed.data.bgColor,
      ratio: parsed.data.contrastRatio,
      required: Number.parseFloat(parsed.data.expectedContrastRatio),
      fontSize: pixelsFrom(parsed.data.fontSize),
      fontWeight: weightFrom(parsed.data.fontWeight),
    };
  }
  return undefined;
};

export const selectorFromTarget = (target: AxeViolation['nodes'][number]['target']): string =>
  target.map((part) => (Array.isArray(part) ? part.join(' >>> ') : part)).join(' >>> ');

const maximumHtmlLength = 600;

const clipHtml = (html: string): string =>
  html.length > maximumHtmlLength ? `${html.slice(0, maximumHtmlLength)}…` : html;

export type LensFinding = Readonly<{
  ruleId: string;
  severity: Severity;
  nodes: readonly Pick<IssueNode, 'selector' | 'html' | 'box'>[];
}>;

const withFix = (ruleId: string, node: IssueNode): IssueNode => {
  const fix = suggestMarkupFix(ruleId, node.html, node.contrast);
  return fix === undefined ? node : { ...node, fix };
};

export const issueFromViolation = (violation: AxeViolation): Issue => {
  const rule = resolveRule(violation.id, violation);
  return {
    ruleId: violation.id,
    severity: severityFromImpact(violation.impact),
    principle: principleOf(rule.criteria),
    category: rule.category,
    criteria: [...rule.criteria],
    bestPractice: rule.bestPractice,
    groups: [...rule.groups],
    title: rule.title,
    explanation: rule.explanation,
    example: rule.example,
    count: Math.max(1, violation.nodes.length),
    nodes: violation.nodes.map((node) => {
      const contrast = readContrast(node);
      return withFix(violation.id, {
        selector: selectorFromTarget(node.target),
        html: clipHtml(node.html),
        ...(contrast ? { contrast } : {}),
      });
    }),
  };
};

export const issueFromFinding = (finding: LensFinding): Issue => {
  const rule = resolveRule(finding.ruleId, {
    help: finding.ruleId,
    description: finding.ruleId,
    tags: [],
  });
  return {
    ruleId: finding.ruleId,
    severity: finding.severity,
    principle: principleOf(rule.criteria),
    category: rule.category,
    criteria: [...rule.criteria],
    bestPractice: rule.bestPractice,
    groups: [...rule.groups],
    title: rule.title,
    explanation: rule.explanation,
    example: rule.example,
    count: Math.max(1, finding.nodes.length),
    nodes: finding.nodes.map((node) =>
      withFix(finding.ruleId, { ...node, html: clipHtml(node.html) }),
    ),
  };
};

export const sortIssues = (issues: readonly Issue[]): Issue[] =>
  [...issues].sort(
    (left, right) =>
      compareSeverity(left.severity, right.severity) ||
      Number(left.bestPractice) - Number(right.bestPractice) ||
      right.count - left.count,
  );

export const collectIssues = (
  violations: readonly AxeViolation[],
  findings: readonly LensFinding[],
): Issue[] =>
  sortIssues([
    ...violations.map(issueFromViolation),
    ...findings.filter((finding) => finding.nodes.length > 0).map(issueFromFinding),
  ]);

export const axeTags = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
  'best-practice',
] as const;

import {
  findCriterion,
  renderHtmlReport,
  severityNames,
  type Issue,
  type Report,
} from '@a11y-lens/core';
import type { OutputFormat } from './options';

const listedNodes = 3;

const labels = {
  score: 'Skor',
  issues: 'Sorun türü',
  clean: 'Otomatik denetim sorun bulamadı.',
  more: 'öğe daha',
} as const;

const formatCriteria = (issue: Issue): string =>
  issue.criteria
    .map((number) => `WCAG ${number} ${findCriterion(number)?.name ?? ''}`.trim())
    .join(', ');

const formatIssue = (issue: Issue): string => {
  const nodes = issue.nodes.slice(0, listedNodes).map((node) => `    ${node.selector}`);
  const remaining = issue.count - nodes.length;
  return [
    `[${severityNames[issue.severity]}] ${issue.title} (${issue.count})`,
    `  ${issue.ruleId}, ${formatCriteria(issue)}`,
    ...nodes,
    ...(remaining > 0 ? [`    +${remaining} ${labels.more}`] : []),
  ].join('\n');
};

export const formatText = (report: Report): string => {
  const summary = [
    report.title,
    report.url,
    `${labels.score}: ${report.score.value}/100`,
    `${labels.issues}: ${report.issues.length}`,
  ].join('\n');
  const body =
    report.issues.length === 0
      ? labels.clean
      : report.issues.map((issue) => formatIssue(issue)).join('\n\n');
  return `${summary}\n\n${body}\n`;
};

export const formatReport = (report: Report, format: OutputFormat): string => {
  if (format === 'json') return `${JSON.stringify(report, null, 2)}\n`;
  if (format === 'html') return renderHtmlReport(report);
  return formatText(report);
};

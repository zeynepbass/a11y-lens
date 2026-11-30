import {
  findCriterion,
  renderHtmlReport,
  severityNames,
  type Issue,
  type Locale,
  type Report,
} from '@a11y-lens/core';
import type { OutputFormat } from './options';

const listedNodes = 3;

const labels = {
  tr: {
    score: 'Skor',
    issues: 'Sorun türü',
    clean: 'Otomatik denetim sorun bulamadı.',
    more: 'öğe daha',
  },
  en: {
    score: 'Score',
    issues: 'Issue types',
    clean: 'Automated checks found no issues.',
    more: 'more',
  },
} as const;

const formatCriteria = (issue: Issue, locale: Locale): string =>
  issue.criteria
    .map((number) => `WCAG ${number} ${findCriterion(number)?.name[locale] ?? ''}`.trim())
    .join(', ');

const formatIssue = (issue: Issue, locale: Locale): string => {
  const nodes = issue.nodes.slice(0, listedNodes).map((node) => `    ${node.selector}`);
  const remaining = issue.count - nodes.length;
  return [
    `[${severityNames[issue.severity][locale]}] ${issue.title[locale]} (${issue.count})`,
    `  ${issue.ruleId}, ${formatCriteria(issue, locale)}`,
    ...nodes,
    ...(remaining > 0 ? [`    +${remaining} ${labels[locale].more}`] : []),
  ].join('\n');
};

export const formatText = (report: Report, locale: Locale): string => {
  const text = labels[locale];
  const summary = [
    report.title,
    report.url,
    `${text.score}: ${report.score.value}/100`,
    `${text.issues}: ${report.issues.length}`,
  ].join('\n');
  const body =
    report.issues.length === 0
      ? text.clean
      : report.issues.map((issue) => formatIssue(issue, locale)).join('\n\n');
  return `${summary}\n\n${body}\n`;
};

export const formatReport = (report: Report, format: OutputFormat, locale: Locale): string => {
  if (format === 'json') return `${JSON.stringify(report, null, 2)}\n`;
  if (format === 'html') return renderHtmlReport(report, locale);
  return formatText(report, locale);
};

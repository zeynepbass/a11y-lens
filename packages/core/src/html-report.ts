import { affectedGroupNames } from './affected-groups';
import type { Locale } from './localized';
import type { Issue, IssueNode, Report } from './report';
import { severityNames, severities } from './severity';
import { findCriterion, principleNames, principles } from './wcag';

const escapes: Readonly<Record<string, string>> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export const escapeHtml = (text: string): string =>
  text.replace(/[&<>"']/g, (character) => escapes[character] ?? character);

const labels = {
  tr: {
    report: 'Erişilebilirlik raporu',
    score: 'Skor',
    scanned: 'Tarama zamanı',
    issues: 'Sorunlar',
    none: 'Otomatik denetimde sorun bulunmadı.',
    affects: 'Etkilenenler',
    markup: 'Hatalı kod',
    fix: 'Önerilen düzeltme',
    occurrences: 'öğe',
    best: 'İyi uygulama',
    summary: 'Özet',
    snapshot: 'Öğenin ekran görüntüsü',
  },
  en: {
    report: 'Accessibility report',
    score: 'Score',
    scanned: 'Scanned at',
    issues: 'Issues',
    none: 'Automated checks found no issues.',
    affects: 'Affects',
    markup: 'Failing markup',
    fix: 'Suggested fix',
    occurrences: 'elements',
    best: 'Best practice',
    summary: 'Summary',
    snapshot: 'Screenshot of the element',
  },
} as const;

const styles = `
:root{color-scheme:light;--paper:#fafaf7;--ink:#111;--accent:#1f4fd8;--line:#8a8a84}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font:1rem/1.6 "Atkinson Hyperlegible",system-ui,sans-serif}
main{max-width:60rem;margin:0 auto;padding:2rem 1rem}
h1{font-size:2rem;line-height:1.2;margin:0 0 .5rem}
h2{border-top:3px solid var(--ink);padding-top:1rem;margin-top:2.5rem}
article{border:1px solid var(--line);padding:1rem 1.25rem;margin:1rem 0;break-inside:avoid}
article h3{margin:.25rem 0}
pre{background:#f0efe8;border:1px solid var(--line);padding:.75rem;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;font:.875rem/1.5 "JetBrains Mono",ui-monospace,monospace}
.score{font:700 3.5rem/1 "JetBrains Mono",ui-monospace,monospace}
.tag{display:inline-block;border:2px solid var(--ink);padding:0 .5rem;font-weight:700;margin-right:.5rem}
img{max-width:100%;border:1px solid var(--line)}
a{color:var(--accent)}
table{border-collapse:collapse}
th,td{border:1px solid var(--line);padding:.25rem .75rem;text-align:left}
`;

const renderNode = (node: IssueNode, locale: Locale): string => {
  const text = labels[locale];
  const snapshot = node.snapshot?.startsWith('data:image/')
    ? `<p><img src="${escapeHtml(node.snapshot)}" alt="${text.snapshot}"></p>`
    : '';
  const fix = node.fix ? `<p>${text.fix}</p><pre><code>${escapeHtml(node.fix)}</code></pre>` : '';
  return `${snapshot}<p>${text.markup}</p><pre><code>${escapeHtml(node.html)}</code></pre>${fix}`;
};

const renderCriteria = (issue: Issue, locale: Locale): string =>
  issue.criteria
    .map(findCriterion)
    .filter((criterion) => criterion !== undefined)
    .map(
      (criterion) =>
        `<a href="${criterion.url}">WCAG ${criterion.number} ${escapeHtml(criterion.name[locale])} (${criterion.level})</a>`,
    )
    .join(', ');

const renderIssue = (issue: Issue, locale: Locale): string => {
  const text = labels[locale];
  const groups = issue.groups.map((group) => affectedGroupNames[group][locale]).join(', ');
  const best = issue.bestPractice ? ` <span class="tag">${text.best}</span>` : '';
  const example = issue.nodes.some((node) => node.fix)
    ? ''
    : `<p>${text.fix}</p><pre><code>${escapeHtml(issue.example)}</code></pre>`;
  return `<article><p><span class="tag">${severityNames[issue.severity][locale]}</span>${best} ${issue.count} ${text.occurrences}</p>
<h3>${escapeHtml(issue.title[locale])}</h3><p>${renderCriteria(issue, locale)}</p><p>${escapeHtml(issue.explanation[locale])}</p>
<p>${text.affects}: ${groups}</p>${issue.nodes
    .slice(0, 5)
    .map((node) => renderNode(node, locale))
    .join('')}${example}</article>`;
};

const renderSummary = (report: Report, locale: Locale): string => {
  const severityRows = severities
    .map((severity) => {
      const count = report.issues
        .filter((issue) => issue.severity === severity)
        .reduce((total, issue) => total + issue.count, 0);
      return `<tr><th scope="row">${severityNames[severity][locale]}</th><td>${count}</td></tr>`;
    })
    .join('');
  const principleRows = principles
    .map(
      (principle) =>
        `<tr><th scope="row">${principleNames[principle][locale]}</th><td>${report.score.byPrinciple[principle]}</td></tr>`,
    )
    .join('');
  return `<table><caption>${labels[locale].summary}</caption><tbody>${severityRows}${principleRows}</tbody></table>`;
};

const renderPrinciples = (report: Report, locale: Locale): string =>
  principles
    .map((principle) => {
      const issues = report.issues.filter((issue) => issue.principle === principle);
      if (issues.length === 0) return '';
      return `<section><h2>${principleNames[principle][locale]}</h2>${issues
        .map((issue) => renderIssue(issue, locale))
        .join('')}</section>`;
    })
    .join('');

export const renderHtmlReport = (report: Report, locale: Locale): string => {
  const text = labels[locale];
  const body =
    report.issues.length === 0 ? `<p>${text.none}</p>` : renderPrinciples(report, locale);
  return `<!doctype html>
<html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${text.report}: ${escapeHtml(report.title || report.url)}</title><style>${styles}</style></head>
<body><main><h1>${text.report}</h1><p>${escapeHtml(report.title)}<br>${escapeHtml(report.url)}</p>
<p>${text.scanned}: <time datetime="${escapeHtml(report.scannedAt)}">${escapeHtml(report.scannedAt)}</time></p>
<p>${text.score}: <span class="score">${report.score.value}</span> / 100</p>${renderSummary(report, locale)}${body}</main></body></html>
`;
};

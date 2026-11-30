import { findCriterion, severityNames, type Issue, type Locale } from '@a11y-lens/core';
import { Button, SeverityBadge } from '@a11y-lens/ui';
import { texts } from './texts';

const visibleNodes = 5;

type IssueItemProps = {
  issue: Issue;
  locale: Locale;
  onShow: (selector: string) => void;
};

export const IssueItem = ({ issue, locale, onShow }: IssueItemProps) => {
  const text = texts[locale];
  const nodes = issue.nodes.slice(0, visibleNodes);
  const remaining = issue.count - nodes.length;
  return (
    <li className="panel__issue">
      <div className="panel__issue-header">
        <SeverityBadge severity={issue.severity} label={severityNames[issue.severity][locale]} />
        <span>{text.elements(issue.count)}</span>
      </div>
      <h2>{issue.title[locale]}</h2>
      <p>
        {issue.criteria
          .map((number) => `WCAG ${number} ${findCriterion(number)?.name[locale] ?? ''}`)
          .join(', ')}
      </p>
      <p>{issue.explanation[locale]}</p>
      <ul className="panel__nodes">
        {nodes.map((node) => (
          <li key={node.selector}>
            <code>{node.selector}</code>
            <Button
              variant="quiet"
              aria-label={`${text.show}: ${node.selector}`}
              onClick={() => onShow(node.selector)}
            >
              {text.show}
            </Button>
          </li>
        ))}
      </ul>
      {remaining > 0 ? <p>{text.more(remaining)}</p> : null}
    </li>
  );
};

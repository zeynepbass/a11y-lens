import { findCriterion, severityNames, type Issue } from '@a11y-lens/core';
import { Button, SeverityBadge } from '@a11y-lens/ui';
import { texts } from './texts';

const visibleNodes = 5;

type IssueItemProps = {
  issue: Issue;
  onShow: (selector: string) => void;
};

export const IssueItem = ({ issue, onShow }: IssueItemProps) => {
  const nodes = issue.nodes.slice(0, visibleNodes);
  const remaining = issue.count - nodes.length;
  return (
    <li className="panel__issue">
      <div className="panel__issue-header">
        <SeverityBadge severity={issue.severity} label={severityNames[issue.severity]} />
        <span>{texts.elements(issue.count)}</span>
      </div>
      <h2>{issue.title}</h2>
      <p>
        {issue.criteria
          .map((number) => `WCAG ${number} ${findCriterion(number)?.name ?? ''}`)
          .join(', ')}
      </p>
      <p>{issue.explanation}</p>
      <ul className="panel__nodes">
        {nodes.map((node) => (
          <li key={node.selector}>
            <code>{node.selector}</code>
            <Button
              variant="quiet"
              aria-label={`${texts.show}: ${node.selector}`}
              onClick={() => onShow(node.selector)}
            >
              {texts.show}
            </Button>
          </li>
        ))}
      </ul>
      {remaining > 0 ? <p>{texts.more(remaining)}</p> : null}
    </li>
  );
};

'use client';

import { affectedGroupNames, findCriterion, severityNames, type Issue } from '@a11y-lens/core';
import { Button, CodeBlock, SeverityBadge, Tag } from '@a11y-lens/ui';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { IssueOccurrence } from './IssueOccurrence';

const initiallyVisible = 1;

export const IssueCard = ({ issue }: { issue: Issue }) => {
  const translate = useTranslations('issues');
  const locale = useLocale();
  const [expanded, setExpanded] = useState(false);
  const nodes = expanded ? issue.nodes : issue.nodes.slice(0, initiallyVisible);
  const hidden = issue.nodes.length - nodes.length;
  const hasFix = issue.nodes.some((node) => node.fix !== undefined);
  const titleId = `issue-${issue.ruleId}`;

  return (
    <article aria-labelledby={titleId} className="border border-line-strong bg-surface p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-3">
        <SeverityBadge severity={issue.severity} label={severityNames[issue.severity][locale]} />
        {issue.bestPractice ? <Tag>{translate('bestPractice')}</Tag> : null}
        <span className="font-mono">{translate('elements', { count: issue.count })}</span>
      </div>
      <h3 id={titleId} className="mt-4 text-xl font-bold">
        {issue.title[locale]}
      </h3>
      <ul className="mt-2 grid gap-1">
        {issue.criteria.map((number) => {
          const criterion = findCriterion(number);
          if (!criterion) return null;
          return (
            <li key={number}>
              <a href={criterion.url}>
                {translate('wcag', {
                  number,
                  name: criterion.name[locale],
                  level: criterion.level,
                })}
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 max-w-[70ch]">{issue.explanation[locale]}</p>
      <h4 className="mt-4 font-bold">{translate('affects')}</h4>
      <ul className="mt-2 flex flex-wrap gap-2">
        {issue.groups.map((group) => (
          <li key={group}>
            <Tag>{affectedGroupNames[group][locale]}</Tag>
          </li>
        ))}
      </ul>
      <div className="mt-5 grid gap-6">
        {nodes.map((node, position) => (
          <IssueOccurrence key={`${node.selector}-${position}`} node={node} index={position + 1} />
        ))}
      </div>
      {hidden > 0 ? (
        <div className="no-print mt-5">
          <Button onClick={() => setExpanded(true)}>{translate('more', { count: hidden })}</Button>
        </div>
      ) : null}
      {hasFix ? null : (
        <div className="mt-5">
          <CodeBlock
            title={translate('example')}
            code={issue.example}
            tone="good"
            copyLabel={translate('copy')}
            copiedLabel={translate('copied')}
          />
        </div>
      )}
    </article>
  );
};

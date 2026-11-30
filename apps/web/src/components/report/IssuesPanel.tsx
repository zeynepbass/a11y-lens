'use client';

import { principleNames, type Report } from '@a11y-lens/core';
import { Notice } from '@a11y-lens/ui';
import { useLocale, useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { useReportStore } from '@/client/stores';
import { filterIssues, groupByPrinciple } from './filter-issues';
import { IssueCard } from './IssueCard';

export const IssuesPanel = ({ report }: { report: Report }) => {
  const translate = useTranslations('issues');
  const locale = useLocale();
  const severities = useReportStore((state) => state.severities);
  const principles = useReportStore((state) => state.principles);
  const includeBestPractices = useReportStore((state) => state.includeBestPractices);

  const visible = useMemo(
    () => filterIssues(report.issues, { severities, principles, includeBestPractices }),
    [report.issues, severities, principles, includeBestPractices],
  );

  if (report.issues.length === 0) {
    return (
      <Notice tone="success" title={translate('noneTitle')}>
        <p>{translate('noneText')}</p>
      </Notice>
    );
  }

  return (
    <div>
      <p role="status">{translate('visible', { count: visible.length })}</p>
      {visible.length === 0 ? <p className="mt-4">{translate('filtered')}</p> : null}
      {groupByPrinciple(visible).map((group) => (
        <section key={group.principle} aria-labelledby={`principle-${group.principle}`}>
          <h2
            id={`principle-${group.principle}`}
            className="mt-8 mb-4 text-[length:var(--text-xl)] font-bold"
          >
            {principleNames[group.principle][locale]}
          </h2>
          <div className="grid grid-cols-1 gap-6">
            {group.issues.map((issue) => (
              <IssueCard key={issue.ruleId} issue={issue} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

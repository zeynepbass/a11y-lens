'use client';

import {
  principleNames,
  principles,
  severities,
  severityNames,
  type Report,
} from '@a11y-lens/core';
import { SeverityIcon, ToggleChip } from '@a11y-lens/ui';
import { useLocale, useTranslations } from 'next-intl';
import { useReportStore } from '@/client/stores';
import { countBy } from './filter-issues';

export const ReportFilters = ({ report }: { report: Report }) => {
  const translate = useTranslations('report');
  const locale = useLocale();
  const filters = useReportStore();

  return (
    <section aria-labelledby="filters-title" className="no-print">
      <h2 id="filters-title" className="rule-top pt-2 text-lg font-bold">
        {translate('filters')}
      </h2>
      <div role="group" aria-label={translate('severity')} className="mt-3 flex flex-wrap gap-2">
        {severities.map((severity) => (
          <ToggleChip
            key={severity}
            pressed={filters.severities.has(severity)}
            onPressedChange={() => filters.toggleSeverity(severity)}
          >
            <SeverityIcon severity={severity} />
            {severityNames[severity][locale]}{' '}
            {countBy(report.issues, (issue) => issue.severity, severity)}
          </ToggleChip>
        ))}
      </div>
      <div role="group" aria-label={translate('principles')} className="mt-4 flex flex-wrap gap-2">
        {principles.map((principle) => (
          <ToggleChip
            key={principle}
            pressed={filters.principles.has(principle)}
            onPressedChange={() => filters.togglePrinciple(principle)}
          >
            {principleNames[principle][locale]}
          </ToggleChip>
        ))}
      </div>
      <div className="mt-4">
        <ToggleChip
          pressed={filters.includeBestPractices}
          onPressedChange={filters.setIncludeBestPractices}
        >
          {translate('bestPractice')}
        </ToggleChip>
      </div>
    </section>
  );
};

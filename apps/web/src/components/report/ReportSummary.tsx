'use client';

import { gradeOf, principleNames, principles, type Report } from '@a11y-lens/core';
import { ScoreRing } from '@a11y-lens/ui';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ReportActions } from './ReportActions';
import { ReportFilters } from './ReportFilters';
import { countBy } from './filter-issues';

export const ReportSummary = ({ report }: { report: Report }) => {
  const translate = useTranslations('report');
  const locale = useLocale();
  const grade = translate(`grades.${gradeOf(report.score.value)}`);

  return (
    <div className="grid gap-8">
      <div className="grid justify-items-start gap-3">
        <ScoreRing
          value={report.score.value}
          label={translate('scoreLabel', { value: report.score.value, grade })}
          caption={translate('scoreCaption')}
        />
        <p className="text-xl font-bold">{grade}</p>
        <Link href="/method" className="no-print text-accent-text underline underline-offset-4">
          {translate('howScore')}
        </Link>
      </div>
      <section aria-labelledby="principles-title">
        <h2 id="principles-title" className="rule-top pt-2 text-lg font-bold">
          {translate('principles')}
        </h2>
        <dl className="mt-2 grid gap-2">
          {principles.map((principle) => (
            <div key={principle}>
              <dt className="font-bold">{principleNames[principle][locale]}</dt>
              <dd>
                {translate('principleRow', {
                  issues: countBy(report.issues, (issue) => issue.principle, principle),
                  score: report.score.byPrinciple[principle],
                })}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <ReportFilters report={report} />
      <ReportActions report={report} />
    </div>
  );
};

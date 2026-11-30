'use client';

import {
  compareReports,
  gradeOf,
  severityNames,
  type Comparison,
  type IssueChange,
  type Report,
} from '@a11y-lens/core';
import { Notice, ScoreRing, SeverityBadge, buttonClass } from '@a11y-lens/ui';
import { useQuery } from '@tanstack/react-query';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { loadReport } from '@/client/report-storage';
import { Link } from '@/i18n/navigation';

const sections = ['fixed', 'introduced', 'worsened', 'improved', 'unchanged'] as const;

type Pair = Readonly<{ before: Report; after: Report }>;

const loadPair = async (before: string, after: string): Promise<Pair | null> => {
  const [first, second] = await Promise.all([loadReport(before), loadReport(after)]);
  return first && second ? { before: first, after: second } : null;
};

const ReportColumn = ({ report, label }: { report: Report; label: string }) => {
  const translate = useTranslations('report');
  const format = useFormatter();
  const grade = translate(`grades.${gradeOf(report.score.value)}`);
  return (
    <section aria-label={label} className="rule-top pt-3">
      <h2 className="text-lg font-bold">{label}</h2>
      <p className="break-words">{report.title || report.url}</p>
      <p>
        <time dateTime={report.scannedAt}>
          {format.dateTime(new Date(report.scannedAt), {
            dateStyle: 'medium',
            timeStyle: 'medium',
          })}
        </time>
      </p>
      <div className="mt-3">
        <ScoreRing
          value={report.score.value}
          label={translate('scoreLabel', { value: report.score.value, grade })}
          caption={translate('scoreCaption')}
          size={140}
        />
      </div>
    </section>
  );
};

const ChangeList = ({ changes }: { changes: readonly IssueChange[] }) => {
  const translate = useTranslations('compare');
  const locale = useLocale();
  if (changes.length === 0) return <p className="mt-2">{translate('none')}</p>;
  return (
    <ul className="mt-3 grid gap-3">
      {changes.map(({ issue, before, after }) => (
        <li
          key={issue.ruleId}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-3"
        >
          <SeverityBadge severity={issue.severity} label={severityNames[issue.severity][locale]} />
          <span className="min-w-0 flex-1 basis-60">{issue.title[locale]}</span>
          <span className="font-mono">{translate('change', { before, after })}</span>
        </li>
      ))}
    </ul>
  );
};

const signed = (value: number): string => (value > 0 ? `+${value}` : String(value));

const ComparisonSections = ({ comparison }: { comparison: Comparison }) => {
  const translate = useTranslations('compare');
  return sections.map((section) => (
    <section key={section} aria-labelledby={`compare-${section}`} className="mt-10">
      <h2 id={`compare-${section}`} className="rule-top pt-3 text-xl font-bold">
        {translate(section)} <span className="font-mono">({comparison[section].length})</span>
      </h2>
      <ChangeList changes={comparison[section]} />
    </section>
  ));
};

export const CompareView = () => {
  const translate = useTranslations('compare');
  const parameters = useSearchParams();
  const before = parameters.get('before') ?? '';
  const after = parameters.get('after') ?? '';
  const { data: pair, isPending } = useQuery({
    queryKey: ['compare', before, after],
    queryFn: () => loadPair(before, after),
  });

  if (isPending) return null;
  if (!pair) {
    return (
      <div className="mt-6 grid justify-items-start gap-6">
        <Notice tone="error" title={translate('missing')} />
        <Link href="/history" className={buttonClass()}>
          {translate('back')}
        </Link>
      </div>
    );
  }

  const comparison = compareReports(pair.before, pair.after);

  return (
    <div className="mt-6">
      <div className="grid gap-8 sm:grid-cols-2">
        <ReportColumn report={pair.before} label={translate('before')} />
        <ReportColumn report={pair.after} label={translate('after')} />
      </div>
      <p className="mt-8 text-2xl font-bold">
        {translate('delta', { value: signed(comparison.scoreDelta) })}
      </p>
      <ComparisonSections comparison={comparison} />
    </div>
  );
};

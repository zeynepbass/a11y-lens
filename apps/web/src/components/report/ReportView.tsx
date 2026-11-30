'use client';

import { Notice, buttonClass } from '@a11y-lens/ui';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { useReportStore } from '@/client/stores';
import { Link } from '@/i18n/navigation';
import { ReportHeader } from './ReportHeader';
import { ReportSummary } from './ReportSummary';
import { ReportTabs } from './ReportTabs';
import { useReport } from './use-report';

const MissingReport = () => {
  const translate = useTranslations('report');
  return (
    <section className="max-w-3xl pt-6">
      <h1 className="text-[length:var(--text-2xl)] font-bold">{translate('missingTitle')}</h1>
      <p className="mt-4 text-lg">{translate('missingText')}</p>
      <p className="mt-8">
        <Link href="/" className={buttonClass('primary')}>
          {translate('newScan')}
        </Link>
      </p>
    </section>
  );
};

export const ReportView = () => {
  const translate = useTranslations('report');
  const { data: report, isPending, isError } = useReport();
  const reset = useReportStore((state) => state.reset);

  useEffect(() => reset, [reset]);

  if (isPending) {
    return (
      <section className="pt-6">
        <h1 className="text-[length:var(--text-2xl)] font-bold">{translate('title')}</h1>
        <p role="status" className="mt-4 text-lg">
          {translate('loading')}
        </p>
      </section>
    );
  }
  if (isError || !report) return <MissingReport />;

  return (
    <div className="pt-2">
      <ReportHeader report={report} />
      {report.partial ? (
        <div className="mt-6">
          <Notice title={translate('shared')} />
        </div>
      ) : null}
      <div className="report-grid mt-8 grid items-start gap-10 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <aside
          aria-label={translate('summary')}
          className="report-aside lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto lg:pe-3"
        >
          <ReportSummary report={report} />
        </aside>
        <ReportTabs report={report} />
      </div>
    </div>
  );
};

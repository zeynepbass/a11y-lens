'use client';

import type { Report } from '@a11y-lens/core';
import { useFormatter, useTranslations } from 'next-intl';
import { safeLink } from './safe-link';

export const ReportHeader = ({ report }: { report: Report }) => {
  const translate = useTranslations('report');
  const format = useFormatter();
  const link = safeLink(report.url);

  const facts = [
    {
      label: translate('scannedAt'),
      value: (
        <time dateTime={report.scannedAt}>
          {format.dateTime(new Date(report.scannedAt), { dateStyle: 'long', timeStyle: 'short' })}
        </time>
      ),
    },
    { label: translate('engine'), value: report.engine },
    {
      label: translate('duration'),
      value: translate('seconds', { value: (report.durationMs / 1000).toFixed(1) }),
    },
    { label: translate('passes'), value: report.passCount },
    { label: translate('review'), value: report.reviewCount },
  ];

  return (
    <header>
      <p className="font-bold">{translate('title')}</p>
      <h1 className="mt-1 text-[length:var(--text-2xl)] font-bold break-words">
        {report.title || report.url}
      </h1>
      <p className="mt-2 break-all">
        {link ? <a href={link}>{report.url}</a> : <span className="font-mono">{report.url}</span>}
      </p>
      <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-3 border-y border-line-strong py-3">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-muted">{fact.label}</dt>
            <dd className="font-mono">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
};

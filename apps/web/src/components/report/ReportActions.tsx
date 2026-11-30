'use client';

import { renderHtmlReport, toShareHash, type Report } from '@a11y-lens/core';
import { Button } from '@a11y-lens/ui';
import { useLocale, useTranslations } from 'next-intl';
import { useId, useState } from 'react';
import { downloadText, reportFilename } from '@/client/download';
import { useReportStore } from '@/client/stores';

export const ReportActions = ({ report }: { report: Report }) => {
  const translate = useTranslations('report');
  const locale = useLocale();
  const fieldId = useId();
  const setTab = useReportStore((state) => state.setTab);
  const [link, setLink] = useState('');
  const [copied, setCopied] = useState(false);

  const share = async (): Promise<void> => {
    const address = `${window.location.origin}${window.location.pathname}${toShareHash(report)}`;
    setLink(address);
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const exportJson = (): void =>
    downloadText(
      reportFilename(report.url, 'json'),
      'application/json',
      JSON.stringify(report, null, 2),
    );

  const exportHtml = (): void =>
    downloadText(reportFilename(report.url, 'html'), 'text/html', renderHtmlReport(report, locale));

  const print = (): void => {
    setTab('issues');
    window.setTimeout(() => window.print(), 100);
  };

  return (
    <section aria-labelledby="actions-title" className="no-print">
      <h2 id="actions-title" className="rule-top pt-2 text-lg font-bold">
        {translate('actions')}
      </h2>
      <div className="mt-3 grid gap-2">
        <Button variant="primary" onClick={() => void share()}>
          {translate('share')}
        </Button>
        <p role="status">{copied ? translate('shareCopied') : ''}</p>
        {link ? (
          <div>
            <label htmlFor={fieldId}>{translate('shareField')}</label>
            <input
              id={fieldId}
              readOnly
              value={link}
              className="al-field__input min-h-11 font-mono text-base"
              onFocus={(event) => event.target.select()}
            />
          </div>
        ) : null}
        <Button onClick={exportJson}>{translate('json')}</Button>
        <Button onClick={exportHtml}>{translate('html')}</Button>
        <Button onClick={print}>{translate('print')}</Button>
      </div>
    </section>
  );
};

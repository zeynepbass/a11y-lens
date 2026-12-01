'use client';

import { Button, buttonClass } from '@a11y-lens/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useFormatter, useTranslations } from 'next-intl';
import { useState } from 'react';
import { listReports, removeReport, type ReportSummary } from '@/client/report-storage';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const queryKey = ['reports'] as const;
const selectionLimit = 2;

const toggleSelection = (selection: readonly string[], id: string): string[] =>
  selection.includes(id)
    ? selection.filter((selected) => selected !== id)
    : [...selection, id].slice(-selectionLimit);

const chronological = (
  reports: readonly ReportSummary[],
  selection: readonly string[],
): ReportSummary[] =>
  reports
    .filter((report) => selection.includes(report.id))
    .sort((left, right) => left.scannedAt.localeCompare(right.scannedAt));

export const HistoryView = () => {
  const translate = useTranslations('history');
  const format = useFormatter();
  const router = useRouter();
  const client = useQueryClient();
  const [selection, setSelection] = useState<readonly string[]>([]);
  const { data: reports = [], isPending } = useQuery({ queryKey, queryFn: listReports });
  const removal = useMutation({
    mutationFn: removeReport,
    onSuccess: (_result, id) => {
      setSelection((current) => current.filter((selected) => selected !== id));
      return client.invalidateQueries({ queryKey });
    },
  });

  const ready = selection.length === selectionLimit;

  const compare = (): void => {
    const [before, after] = chronological(reports, selection);
    if (before && after) router.push(`/compare?before=${before.id}&after=${after.id}`);
  };

  if (isPending) return null;
  if (reports.length === 0) {
    return (
      <div className="mt-6">
        <p className="text-lg">{translate('empty')}</p>
        <p className="mt-6">
          <Link href="/" className={buttonClass('primary')}>
            {translate('start')}
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 grid gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="primary" unavailable={!ready} onClick={compare}>
          {translate('compare')}
        </Button>
        <p role="status">{translate('selection', { count: selection.length })}</p>
      </div>
      <div
        className="scroll-region border-0"
        role="region"
        aria-label={translate('table')}
        tabIndex={0}
      >
        <table className="data-table min-w-[44rem]">
          <caption>{translate('table')}</caption>
          <thead>
            <tr>
              <th scope="col">{translate('select')}</th>
              <th scope="col">{translate('page')}</th>
              <th scope="col">{translate('date')}</th>
              <th scope="col">{translate('score')}</th>
              <th scope="col">{translate('issues')}</th>
              <th scope="col">{translate('remove')}</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => {
              const title = report.title || translate('untitled');
              const date = format.dateTime(new Date(report.scannedAt), {
                dateStyle: 'medium',
                timeStyle: 'medium',
              });
              return (
                <tr key={report.id}>
                  <td>
                    <input
                      type="checkbox"
                      className="size-6 accent-accent"
                      aria-label={translate('selectLabel', { title, date })}
                      checked={selection.includes(report.id)}
                      onChange={() =>
                        setSelection((current) => toggleSelection(current, report.id))
                      }
                    />
                  </td>
                  <th scope="row">
                    <Link
                      href={`/report?id=${report.id}`}
                      className="text-accent-text underline underline-offset-4"
                    >
                      {title}
                    </Link>
                    <br />
                    <span className="font-mono font-normal break-all">{report.url}</span>
                  </th>
                  <td>{date}</td>
                  <td className="font-mono font-bold">{report.score}</td>
                  <td className="font-mono">{report.issueCount}</td>
                  <td>
                    <Button
                      variant="quiet"
                      aria-label={translate('removeLabel', { title, date })}
                      onClick={() => removal.mutate(report.id)}
                    >
                      {translate('remove')}
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

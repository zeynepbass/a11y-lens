'use client';

import type { Report } from '@a11y-lens/core';
import { Tabs, type TabItem } from '@a11y-lens/ui';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { isReportTab, useReportStore, type ReportTab } from '@/client/stores';
import { IssuesPanel } from './IssuesPanel';
import { ImagesPanel } from './ImagesPanel';
import { VisionPanel } from './VisionPanel';
import { ContrastPanel } from './ContrastPanel';
import { HeadingsPanel } from './HeadingsPanel';
import { KeyboardPanel } from './KeyboardPanel';

const panels: readonly Readonly<{
  tab: ReportTab;
  render: (report: Report) => TabItem['content'];
}>[] = [
  { tab: 'issues', render: (report) => <IssuesPanel report={report} /> },
  { tab: 'keyboard', render: (report) => <KeyboardPanel report={report} /> },
  { tab: 'headings', render: (report) => <HeadingsPanel report={report} /> },
  { tab: 'contrast', render: (report) => <ContrastPanel report={report} /> },
  { tab: 'vision', render: (report) => <VisionPanel report={report} /> },
  { tab: 'images', render: (report) => <ImagesPanel report={report} /> },
];

export const ReportTabs = ({ report }: { report: Report }) => {
  const translate = useTranslations('report.tabs');
  const tab = useReportStore((state) => state.tab);
  const setTab = useReportStore((state) => state.setTab);

  useEffect(() => {
    const showIssues = (): void => setTab('issues');
    window.addEventListener('beforeprint', showIssues);
    return () => window.removeEventListener('beforeprint', showIssues);
  }, [setTab]);

  return (
    <div className="min-w-0">
      <Tabs
        label={translate('label')}
        value={tab}
        onValueChange={(value) => {
          if (isReportTab(value)) setTab(value);
        }}
        items={panels.map((panel) => ({
          value: panel.tab,
          label: translate(panel.tab),
          content: panel.render(report),
        }))}
      />
    </div>
  );
};

import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Suspense } from 'react';
import { ReportView } from '@/components/report/ReportView';

export const generateMetadata = async (): Promise<Metadata> => {
  const translate = await getTranslations('report');
  return { title: translate('title'), robots: { index: false } };
};

const ReportPage = () => {
  return (
    <Suspense>
      <ReportView />
    </Suspense>
  );
};

export default ReportPage;

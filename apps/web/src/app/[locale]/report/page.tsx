import { isLocale } from '@a11y-lens/core';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ReportView } from '@/components/report/ReportView';

export const generateMetadata = async ({
  params,
}: PageProps<'/[locale]/report'>): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const translate = await getTranslations({ locale, namespace: 'report' });
  return { title: translate('title'), robots: { index: false } };
};

const ReportPage = async ({ params }: PageProps<'/[locale]/report'>) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  return (
    <Suspense>
      <ReportView />
    </Suspense>
  );
};

export default ReportPage;

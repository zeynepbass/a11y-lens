import { isLocale } from '@a11y-lens/core';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { HistoryView } from '@/components/history/HistoryView';

export const generateMetadata = async ({
  params,
}: PageProps<'/[locale]/history'>): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const translate = await getTranslations({ locale, namespace: 'history' });
  return { title: translate('title') };
};

const Page = async ({ params }: PageProps<'/[locale]/history'>) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const translate = await getTranslations('history');
  return (
    <div className="pt-6">
      <h1 className="text-[length:var(--text-2xl)] font-bold">{translate('title')}</h1>
      <p className="mt-3 max-w-prose text-lg">{translate('lead')}</p>
      <HistoryView />
    </div>
  );
};

export default Page;

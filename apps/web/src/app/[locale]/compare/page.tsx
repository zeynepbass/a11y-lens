import { isLocale } from '@a11y-lens/core';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { CompareView } from '@/components/history/CompareView';

export const generateMetadata = async ({
  params,
}: PageProps<'/[locale]/compare'>): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const translate = await getTranslations({ locale, namespace: 'compare' });
  return { title: translate('title') };
};

const Page = async ({ params }: PageProps<'/[locale]/compare'>) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const translate = await getTranslations('compare');
  return (
    <div className="pt-6">
      <h1 className="text-[length:var(--text-2xl)] font-bold">{translate('title')}</h1>
      <Suspense>
        <CompareView />
      </Suspense>
    </div>
  );
};

export default Page;

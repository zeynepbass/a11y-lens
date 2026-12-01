import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Suspense } from 'react';
import { CompareView } from '@/components/history/CompareView';

export const generateMetadata = async (): Promise<Metadata> => {
  const translate = await getTranslations('compare');
  return { title: translate('title') };
};

const Page = async () => {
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

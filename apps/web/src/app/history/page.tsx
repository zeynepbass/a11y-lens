import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { HistoryView } from '@/components/history/HistoryView';

export const generateMetadata = async (): Promise<Metadata> => {
  const translate = await getTranslations('history');
  return { title: translate('title') };
};

const Page = async () => {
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

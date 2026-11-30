'use client';

import { Button } from '@a11y-lens/ui';
import { useTranslations } from 'next-intl';
import { useStartScan } from './scan-context';

type Sample = Readonly<{ id: string; name: string; href: string }>;

export const SampleList = ({ samples }: { samples: readonly Sample[] }) => {
  const translate = useTranslations('home');
  const start = useStartScan();
  return (
    <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
      {samples.map((sample) => (
        <li
          key={sample.id}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line-strong py-3"
        >
          <a href={sample.href}>{translate('samplesOpen', { name: sample.name })}</a>
          <Button onClick={() => start({ fixture: sample.id }, sample.name)}>
            {translate('samplesScan', { name: sample.name })}
          </Button>
        </li>
      ))}
    </ul>
  );
};

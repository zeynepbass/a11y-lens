'use client';

import { Button } from '@a11y-lens/ui';
import { useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';
import type { ScanFailure } from '@/client/scan-stream';

type ScanErrorPanelProps = {
  failure: ScanFailure;
  target: string;
  onRetry: () => void;
  onBack: () => void;
};

export const ScanErrorPanel = ({ failure, target, onRetry, onBack }: ScanErrorPanelProps) => {
  const translate = useTranslations('scan');
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus();
  }, []);

  const text =
    failure.code === 'rate-limited'
      ? translate('errors.rate-limited.text', { seconds: failure.retryAfterSeconds })
      : translate(`errors.${failure.code}.text`);

  return (
    <section className="max-w-3xl pt-6" data-error-code={failure.code}>
      <h1 ref={heading} tabIndex={-1} className="text-[length:var(--text-2xl)] font-bold">
        {translate(`errors.${failure.code}.title`)}
      </h1>
      <p className="mt-3 break-all">
        {translate('target')}: <span className="font-mono">{target}</span>
      </p>
      <p className="mt-4 max-w-prose text-lg">{text}</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Button variant="primary" onClick={onRetry}>
          {translate('retry')}
        </Button>
        <Button onClick={onBack}>{translate('back')}</Button>
      </div>
    </section>
  );
};

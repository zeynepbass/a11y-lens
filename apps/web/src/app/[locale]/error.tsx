'use client';

import { Button } from '@a11y-lens/ui';
import { useTranslations } from 'next-intl';

const ErrorBoundary = ({ reset }: { error: Error; reset: () => void }) => {
  const translate = useTranslations('errors');
  return (
    <section className="max-w-3xl pt-6" role="alert">
      <h1 className="text-[length:var(--text-2xl)] font-bold">{translate('boundaryTitle')}</h1>
      <p className="mt-4 text-lg">{translate('boundaryText')}</p>
      <p className="mt-8">
        <Button variant="primary" onClick={reset}>
          {translate('retry')}
        </Button>
      </p>
    </section>
  );
};

export default ErrorBoundary;

'use client';

import { scanSteps } from '@a11y-lens/core';
import { Button, ProgressSteps, VisuallyHidden, type StepState } from '@a11y-lens/ui';
import { useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';
import { useScanStore } from '@/client/stores';

const stateOf = (position: number, current: number): StepState => {
  if (position < current) return 'done';
  return position === current ? 'active' : 'waiting';
};

export const ScanProgress = ({ target, onCancel }: { target: string; onCancel: () => void }) => {
  const translate = useTranslations('scan');
  const step = useScanStore((state) => state.step) ?? 'launching';
  const heading = useRef<HTMLHeadingElement>(null);
  const current = scanSteps.indexOf(step);

  useEffect(() => {
    heading.current?.focus();
  }, []);

  return (
    <section className="mx-auto max-w-3xl pt-6" aria-labelledby="progress-title">
      <h1
        id="progress-title"
        ref={heading}
        tabIndex={-1}
        className="text-[length:var(--text-2xl)] font-bold"
      >
        {translate('title')}
      </h1>
      <p className="mt-3 mb-8 break-all">
        {translate('target')}: <span className="font-mono">{target}</span>
      </p>
      <VisuallyHidden>
        <span role="status">{translate(`steps.${step}`)}</span>
      </VisuallyHidden>
      <ProgressSteps
        steps={scanSteps.map((id, position) => {
          const state = stateOf(position, current);
          return {
            id,
            label: translate(`steps.${id}`),
            state,
            stateLabel: translate(`states.${state}`),
          };
        })}
      />
      <div className="mt-8">
        <Button onClick={onCancel}>{translate('cancel')}</Button>
      </div>
    </section>
  );
};

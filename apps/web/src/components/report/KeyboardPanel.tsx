'use client';

import type { Report } from '@a11y-lens/core';
import { Notice } from '@a11y-lens/ui';
import { useTranslations } from 'next-intl';
import { KeyboardMap } from './KeyboardMap';
import { KeyboardTable } from './KeyboardTable';

export const KeyboardPanel = ({ report }: { report: Report }) => {
  const translate = useTranslations('keyboard');
  const { keyboard, screenshot } = report;

  if (report.partial) return <Notice title={translate('unavailable')} />;

  return (
    <section aria-labelledby="keyboard-title" className="grid grid-cols-1 gap-6">
      <div>
        <h2 id="keyboard-title" className="text-[length:var(--text-xl)] font-bold">
          {translate('title')}
        </h2>
        <p className="mt-2 max-w-[70ch]">{translate('lead')}</p>
      </div>
      {keyboard.trap.length > 0 ? (
        <Notice tone="error" title={translate('trap')}>
          <p>{translate('trapText', { count: keyboard.trap.length })}</p>
        </Notice>
      ) : null}
      {keyboard.stops.length === 0 ? (
        <p>{translate('empty')}</p>
      ) : (
        <>
          <p>
            {keyboard.reachedEnd ? `${translate('complete')} ` : ''}
            {translate('coverage', {
              visited: keyboard.stops.length,
              expected: keyboard.expectedCount,
            })}
          </p>
          {screenshot ? <KeyboardMap screenshot={screenshot} keyboard={keyboard} /> : null}
          <KeyboardTable keyboard={keyboard} />
        </>
      )}
    </section>
  );
};

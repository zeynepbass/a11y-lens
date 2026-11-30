'use client';

import type { ContrastFix, Report } from '@a11y-lens/core';
import { ColorSwatch, Notice } from '@a11y-lens/ui';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { groupContrast, type ContrastGroup } from './contrast-groups';
import { ContrastPreview } from './ContrastPreview';

const Suggestion = ({ group, fix }: { group: ContrastGroup; fix: ContrastFix }) => {
  const translate = useTranslations('contrast');
  const { contrast, large } = group;
  const label = translate('suggestion', { level: fix.level });

  return (
    <div className="grid content-start gap-2">
      <h4 className="font-bold">
        {label}{' '}
        <span className="font-normal">
          ({translate('required', { required: String(fix.required) })})
        </span>
      </h4>
      {fix.foreground ? (
        <>
          <ContrastPreview
            label={label}
            foreground={fix.foreground.color}
            background={contrast.background}
            ratio={fix.foreground.ratio}
            large={large}
          />
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {translate('textColor')} <ColorSwatch color={fix.foreground.color} />
            <span className="font-mono">
              {translate('ratio', { ratio: String(fix.foreground.ratio) })}
            </span>
          </p>
        </>
      ) : (
        <p>{translate('unreachable')}</p>
      )}
      {fix.background ? (
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {translate('backgroundColor')} <ColorSwatch color={fix.background.color} />
          <span className="font-mono">
            {translate('ratio', { ratio: String(fix.background.ratio) })}
          </span>
        </p>
      ) : null}
    </div>
  );
};

const ContrastCard = ({ group }: { group: ContrastGroup }) => {
  const translate = useTranslations('contrast');
  const { contrast, large, count } = group;
  return (
    <article className="border border-line-strong bg-surface p-4 sm:p-6">
      <h3 className="text-lg font-bold">
        {translate('pair', { foreground: contrast.foreground, background: contrast.background })}
      </h3>
      <p>
        {translate('occurrences', { count })}, {translate(large ? 'large' : 'normal')}
      </p>
      <div className="mt-4 grid gap-6 md:grid-cols-3">
        <div className="grid content-start gap-2">
          <h4 className="font-bold">{translate('current')}</h4>
          <ContrastPreview
            label={translate('current')}
            foreground={contrast.foreground}
            background={contrast.background}
            ratio={contrast.ratio}
            large={large}
          />
          <p className="font-mono">
            {translate('ratio', { ratio: String(contrast.ratio) })},{' '}
            {translate('required', { required: String(contrast.required) })}
          </p>
        </div>
        {group.fixes.map((fix) => (
          <Suggestion key={fix.level} group={group} fix={fix} />
        ))}
      </div>
    </article>
  );
};

export const ContrastPanel = ({ report }: { report: Report }) => {
  const translate = useTranslations('contrast');
  const groups = useMemo(() => groupContrast(report), [report]);

  return (
    <section aria-labelledby="contrast-title" className="grid grid-cols-1 gap-6">
      <div>
        <h2 id="contrast-title" className="text-[length:var(--text-xl)] font-bold">
          {translate('title')}
        </h2>
        <p className="mt-2 max-w-[70ch]">{translate('lead')}</p>
      </div>
      {groups.length === 0 ? <Notice tone="success" title={translate('empty')} /> : null}
      {groups.map((group) => (
        <ContrastCard key={group.key} group={group} />
      ))}
    </section>
  );
};

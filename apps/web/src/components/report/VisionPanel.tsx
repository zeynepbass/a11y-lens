'use client';

import {
  toFilterMatrix,
  visionDescriptions,
  visionNames,
  visionTypes,
  type Report,
  type VisionType,
} from '@a11y-lens/core';
import { Notice } from '@a11y-lens/ui';
import { useLocale, useTranslations } from 'next-intl';
import { useId, useState } from 'react';

const filterId = (type: VisionType): string => `vision-${type}`;

const VisionFilters = () => (
  <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
    {visionTypes.map((type) => (
      <filter key={type} id={filterId(type)} colorInterpolationFilters="linearRGB">
        <feColorMatrix type="matrix" values={toFilterMatrix(type)} />
      </filter>
    ))}
  </svg>
);

export const VisionPanel = ({ report }: { report: Report }) => {
  const translate = useTranslations('vision');
  const reportText = useTranslations('report');
  const locale = useLocale();
  const name = useId();
  const [selected, setSelected] = useState<VisionType>('protanopia');

  if (!report.screenshot) return <Notice title={reportText('noScreenshot')} />;

  const { dataUrl } = report.screenshot;
  const selectedName = visionNames[selected][locale];

  return (
    <section aria-labelledby="vision-title" className="grid grid-cols-1 gap-6">
      <VisionFilters />
      <div>
        <h2 id="vision-title" className="text-[length:var(--text-xl)] font-bold">
          {translate('title')}
        </h2>
        <p className="mt-2 max-w-[70ch]">{translate('lead')}</p>
      </div>
      <fieldset className="m-0 border-0 p-0">
        <legend className="font-bold">{translate('choose')}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {visionTypes.map((type) => (
            <label key={type} className="flex min-h-11 cursor-pointer items-start gap-3 py-1">
              <input
                type="radio"
                name={name}
                value={type}
                checked={selected === type}
                onChange={() => setSelected(type)}
                className="mt-1 size-5 flex-none accent-accent"
              />
              <span>
                <strong>{visionNames[type][locale]}</strong>
                <br />
                {visionDescriptions[type][locale]}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-6 md:grid-cols-2">
        <figure className="m-0">
          <figcaption className="mb-2 font-bold">{translate('original')}</figcaption>
          <img
            src={dataUrl}
            alt={translate('originalAlt')}
            className="block w-full border border-line-strong"
          />
        </figure>
        <figure className="m-0" aria-live="polite">
          <figcaption className="mb-2 font-bold">{selectedName}</figcaption>
          <img
            src={dataUrl}
            alt={translate('simulatedAlt', { name: selectedName })}
            className="block w-full border border-line-strong"
            style={{ filter: `url(#${filterId(selected)})` }}
          />
        </figure>
      </div>
    </section>
  );
};

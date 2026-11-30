'use client';

import { altVerdicts, type ImageAudit, type Report, type Screenshot } from '@a11y-lens/core';
import { Notice } from '@a11y-lens/ui';
import { useTranslations } from 'next-intl';

const fileName = (source: string): string => {
  const path = source.startsWith('data:') ? 'data:' : (source.split(/[?#]/)[0] ?? source);
  return path.slice(path.lastIndexOf('/') + 1) || source;
};

const isInside = ({ box }: ImageAudit, screenshot: Screenshot): boolean =>
  box.width > 0 && box.height > 0 && box.x >= 0 && box.y + box.height <= screenshot.height;

const Thumbnail = ({ image, screenshot }: { image: ImageAudit; screenshot: Screenshot }) => {
  const translate = useTranslations('images');
  const { x, y, width, height } = image.box;
  return (
    <svg
      viewBox={`${x} ${y} ${width} ${height}`}
      role="img"
      aria-label={translate('thumbnail', { name: fileName(image.source) })}
      className="block max-h-24 w-32 border border-line-strong"
    >
      <image href={screenshot.dataUrl} width={screenshot.width} height={screenshot.height} />
    </svg>
  );
};

const AltText = ({ image }: { image: ImageAudit }) => {
  const translate = useTranslations('images');
  if (image.alt === null) return <em>{translate('noAlt')}</em>;
  return image.alt === '' ? <em>{translate('emptyAlt')}</em> : <>“{image.alt}”</>;
};

const verdictOrder = altVerdicts.filter((verdict) => verdict !== 'ok' && verdict !== 'empty');

export const ImagesPanel = ({ report }: { report: Report }) => {
  const translate = useTranslations('images');
  const { images, screenshot } = report;

  if (report.partial) return <Notice title={translate('unavailable')} />;

  const groups = [...verdictOrder, 'empty' as const, 'ok' as const]
    .map((verdict) => ({
      verdict,
      images: images.filter((image) => image.verdict === verdict),
    }))
    .filter((group) => group.images.length > 0);

  return (
    <section aria-labelledby="images-title" className="grid grid-cols-1 gap-6">
      <div>
        <h2 id="images-title" className="text-[length:var(--text-xl)] font-bold">
          {translate('title')}
        </h2>
        <p className="mt-2 max-w-[70ch]">{translate('lead')}</p>
      </div>
      {images.length === 0 ? <p>{translate('empty')}</p> : null}
      {groups.map((group) => (
        <section key={group.verdict} aria-labelledby={`verdict-${group.verdict}`}>
          <h3 id={`verdict-${group.verdict}`} className="rule-top pt-2 text-lg font-bold">
            {translate(`verdicts.${group.verdict}`)},{' '}
            <span className="font-normal">
              {translate('groupCount', { count: group.images.length })}
            </span>
          </h3>
          <ul className="mt-3 grid gap-4">
            {group.images.map((image) => (
              <li key={image.selector} className="flex flex-wrap items-start gap-4">
                {screenshot && isInside(image, screenshot) ? (
                  <Thumbnail image={image} screenshot={screenshot} />
                ) : null}
                <dl className="min-w-0 flex-1 basis-56">
                  <div>
                    <dt className="inline font-bold">{translate('image')}: </dt>
                    <dd className="inline font-mono break-all">{fileName(image.source)}</dd>
                  </div>
                  <div>
                    <dt className="inline font-bold">{translate('alt')}: </dt>
                    <dd className="inline">
                      <AltText image={image} />
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
};

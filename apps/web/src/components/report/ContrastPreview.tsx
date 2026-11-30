'use client';

import { useTranslations } from 'next-intl';

type ContrastPreviewProps = {
  label: string;
  foreground: string;
  background: string;
  ratio: number;
  large: boolean;
};

export const ContrastPreview = ({
  label,
  foreground,
  background,
  ratio,
  large,
}: ContrastPreviewProps) => {
  const translate = useTranslations('contrast');
  return (
    <svg
      role="img"
      aria-label={translate('preview', { label, foreground, background, ratio: String(ratio) })}
      viewBox="0 0 280 72"
      className="block h-auto w-full border border-line-strong"
    >
      <rect width="280" height="72" fill={background} />
      <text
        x="140"
        y={large ? 46 : 43}
        fill={foreground}
        fontSize={large ? 28 : 20}
        textAnchor="middle"
        aria-hidden="true"
      >
        {translate('sample')}
      </text>
    </svg>
  );
};

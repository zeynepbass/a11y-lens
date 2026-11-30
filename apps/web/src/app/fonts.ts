import localFont from 'next/font/local';

const atkinson = localFont({
  src: [
    { path: '../../../../packages/ui/fonts/atkinson-hyperlegible-latin-400.woff2', weight: '400' },
    { path: '../../../../packages/ui/fonts/atkinson-hyperlegible-latin-700.woff2', weight: '700' },
  ],
  variable: '--font-atkinson',
  display: 'swap',
  adjustFontFallback: false,
});

const atkinsonExtended = localFont({
  src: [
    {
      path: '../../../../packages/ui/fonts/atkinson-hyperlegible-latin-ext-400.woff2',
      weight: '400',
    },
    {
      path: '../../../../packages/ui/fonts/atkinson-hyperlegible-latin-ext-700.woff2',
      weight: '700',
    },
  ],
  variable: '--font-atkinson-ext',
  display: 'swap',
  adjustFontFallback: false,
});

const jetbrains = localFont({
  src: '../../../../packages/ui/fonts/jetbrains-mono-latin-400-700.woff2',
  weight: '400 700',
  variable: '--font-jetbrains',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

const jetbrainsExtended = localFont({
  src: '../../../../packages/ui/fonts/jetbrains-mono-latin-ext-400-700.woff2',
  weight: '400 700',
  variable: '--font-jetbrains-ext',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

export const fontVariables = [atkinson, atkinsonExtended, jetbrains, jetbrainsExtended]
  .map((font) => font.variable)
  .join(' ');

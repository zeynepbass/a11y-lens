export const locales = ['tr', 'en'] as const;

export type Locale = (typeof locales)[number];

export type LocalizedText = Readonly<Record<Locale, string>>;

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && locales.some((locale) => locale === value);

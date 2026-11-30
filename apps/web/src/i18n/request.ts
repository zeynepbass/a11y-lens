import { isLocale } from '@a11y-lens/core';
import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = isLocale(requested) ? requested : routing.defaultLocale;
  const messages =
    locale === 'en'
      ? (await import('../messages/en.json')).default
      : (await import('../messages/tr.json')).default;
  return { locale, messages, timeZone: 'Europe/Istanbul' };
});

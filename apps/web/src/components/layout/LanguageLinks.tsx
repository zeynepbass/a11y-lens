'use client';

import { locales } from '@a11y-lens/core';
import { useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';

const languageNames = { tr: 'Türkçe', en: 'English' } as const;

export const LanguageLinks = ({ label }: { label: string }) => {
  const pathname = usePathname();
  const current = useLocale();
  return (
    <ul className="flex gap-4" aria-label={label}>
      {locales.map((locale) => (
        <li key={locale}>
          <Link
            href={pathname}
            locale={locale}
            lang={locale}
            hrefLang={locale}
            className="nav-link"
            {...(locale === current ? { 'aria-current': 'page' as const } : {})}
          >
            {languageNames[locale]}
          </Link>
        </li>
      ))}
    </ul>
  );
};

import { isLocale, locales } from '@a11y-lens/core';
import { SkipLink } from '@a11y-lens/ui';
import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { Providers } from '@/components/layout/Providers';
import { themeScript } from '@/client/theme';
import { fontVariables } from '../fonts';
import '../globals.css';

type LayoutProps = { children: ReactNode; params: Promise<{ locale: string }> };

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export const generateMetadata = async ({ params }: LayoutProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const translate = await getTranslations({ locale, namespace: 'site' });
  return {
    title: { default: translate('name'), template: `%s – ${translate('name')}` },
    description: translate('description'),
    alternates: { languages: { tr: '/', en: '/en' } },
  };
};

const LocaleLayout = async ({ children, params }: LayoutProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const translate = await getTranslations('site');

  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <NextIntlClientProvider>
          <Providers>
            <SkipLink targetId="content">{translate('skip')}</SkipLink>
            <SiteHeader />
            <main id="content" tabIndex={-1} className="page flex-1 py-8 outline-none">
              {children}
            </main>
            <SiteFooter />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default LocaleLayout;

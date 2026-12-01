import { SkipLink } from '@a11y-lens/ui';
import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { Providers } from '@/components/layout/Providers';
import { themeScript } from '@/client/theme';
import { fontVariables } from './fonts';
import './globals.css';

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export const generateMetadata = async (): Promise<Metadata> => {
  const translate = await getTranslations('site');
  return {
    title: { default: translate('name'), template: `%s – ${translate('name')}` },
    description: translate('description'),
  };
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
  const translate = await getTranslations('site');

  return (
    <html lang="tr" className={fontVariables} suppressHydrationWarning>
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

export default RootLayout;

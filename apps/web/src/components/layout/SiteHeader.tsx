import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { LanguageLinks } from './LanguageLinks';
import { NavLinks } from './NavLinks';
import { ThemeSelect } from './ThemeSelect';

export const SiteHeader = async () => {
  const translate = await getTranslations('site');
  return (
    <header className="no-print">
      <div className="page flex flex-wrap items-center gap-x-8 gap-y-2 py-4">
        <Link href="/" className="nav-link me-auto font-mono text-xl font-bold">
          {translate('name')}
        </Link>
        <nav aria-label={translate('nav')}>
          <NavLinks
            items={[
              { href: '/', label: translate('home') },
              { href: '/history', label: translate('history') },
              { href: '/method', label: translate('method') },
            ]}
          />
        </nav>
        <div className="flex flex-wrap items-center gap-4">
          <LanguageLinks label={translate('language')} />
          <ThemeSelect />
        </div>
      </div>
      <div className="page">
        <div className="rule-top" />
      </div>
    </header>
  );
};

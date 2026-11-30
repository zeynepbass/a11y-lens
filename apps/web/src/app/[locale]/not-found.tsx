import { buttonClass } from '@a11y-lens/ui';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

const NotFound = async () => {
  const translate = await getTranslations('errors');
  return (
    <section className="max-w-3xl pt-6">
      <h1 className="text-[length:var(--text-2xl)] font-bold">{translate('notFoundTitle')}</h1>
      <p className="mt-4 text-lg">{translate('notFoundText')}</p>
      <p className="mt-8">
        <Link href="/" className={buttonClass('primary')}>
          {translate('home')}
        </Link>
      </p>
    </section>
  );
};

export default NotFound;

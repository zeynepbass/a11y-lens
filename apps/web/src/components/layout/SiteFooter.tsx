import { getTranslations } from 'next-intl/server';

export const SiteFooter = async () => {
  const translate = await getTranslations('site');
  return (
    <footer className="no-print page mt-16 pb-10">
      <div className="rule-top flex flex-wrap justify-between gap-x-10 gap-y-3 pt-5">
        <p className="max-w-prose">
          {translate('footer')} {translate('credit')}
        </p>
        <a href="https://github.com/zeynepbass/a11y-lens">{translate('source')}</a>
      </div>
    </footer>
  );
};

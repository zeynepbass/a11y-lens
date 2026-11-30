import { isLocale, severities, severityNames } from '@a11y-lens/core';
import { fixtures } from '@a11y-lens/fixtures';
import { SeverityBadge } from '@a11y-lens/ui';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { SampleList } from '@/components/scan/SampleList';
import { ScanWorkspace } from '@/components/scan/ScanWorkspace';

const checks = ['contrast', 'alt', 'headings', 'keyboard', 'landmarks', 'forms'] as const;

const HomePage = async ({ params }: PageProps<'/[locale]'>) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const translate = await getTranslations('home');
  const samples = fixtures.map((fixture) => ({
    id: fixture.id,
    name: fixture.name[locale],
    href: `/fixtures${fixture.path}`,
  }));

  return (
    <ScanWorkspace>
      <section aria-labelledby="severity-title" className="mt-20">
        <div className="rule-top grid gap-6 pt-5 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 id="severity-title" className="text-2xl font-bold">
              {translate('severityTitle')}
            </h2>
            <p className="mt-3 max-w-prose">{translate('severityLead')}</p>
          </div>
          <ul className="flex flex-wrap content-start gap-3 lg:justify-end">
            {severities.map((severity) => (
              <li key={severity}>
                <SeverityBadge severity={severity} label={severityNames[severity][locale]} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="checks-title" className="mt-16">
        <h2 id="checks-title" className="rule-top pt-5 text-2xl font-bold">
          {translate('checksTitle')}
        </h2>
        <ul className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {checks.map((check) => (
            <li key={check}>
              <h3 className="text-xl font-bold">{translate(`checks.${check}.title`)}</h3>
              <p className="mt-2">{translate(`checks.${check}.text`)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="samples-title" className="mt-16">
        <h2 id="samples-title" className="rule-top pt-5 text-2xl font-bold">
          {translate('samplesTitle')}
        </h2>
        <p className="mt-3 max-w-prose">{translate('samplesLead')}</p>
        <SampleList samples={samples} />
      </section>

      <section aria-labelledby="limits-title" className="mt-16">
        <h2 id="limits-title" className="rule-top pt-5 text-2xl font-bold">
          {translate('limitsTitle')}
        </h2>
        <p className="mt-3 max-w-prose">{translate('limitsText')}</p>
      </section>
    </ScanWorkspace>
  );
};

export default HomePage;

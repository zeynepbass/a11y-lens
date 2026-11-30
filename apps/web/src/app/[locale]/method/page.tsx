import {
  bestPracticeFactor,
  calculateScore,
  criteria,
  decayConstant,
  isLocale,
  ruleCatalog,
  severities,
  severityNames,
  severityWeights,
} from '@a11y-lens/core';
import { SeverityBadge } from '@a11y-lens/ui';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

export const generateMetadata = async ({
  params,
}: PageProps<'/[locale]/method'>): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const translate = await getTranslations({ locale, namespace: 'method' });
  return { title: translate('title') };
};

const coveredCriteria = criteria
  .map((criterion) => ({
    criterion,
    rules: ruleCatalog.filter((rule) => rule.criteria.includes(criterion.number)).length,
  }))
  .filter(({ rules }) => rules > 0);

const scoreWithOne = (severity: (typeof severities)[number]): number =>
  calculateScore([{ severity, bestPractice: false, count: 1, principle: 'perceivable' }]).value;

const MethodPage = async ({ params }: PageProps<'/[locale]/method'>) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const translate = await getTranslations('method');
  const severityText = await getTranslations('report');

  return (
    <div className="pt-6">
      <h1 className="text-[length:var(--text-2xl)] font-bold">{translate('title')}</h1>
      <p className="mt-3 max-w-prose text-lg">{translate('lead')}</p>

      <section aria-labelledby="steps-title" className="mt-10">
        <h2 id="steps-title" className="rule-top pt-3 text-xl font-bold">
          {translate('stepsTitle')}
        </h2>
        <ol className="mt-4 grid max-w-prose list-decimal gap-3 ps-6">
          <li>{translate('step1')}</li>
          <li>{translate('step2')}</li>
          <li>{translate('step3')}</li>
        </ol>
      </section>

      <section aria-labelledby="formula-title" className="mt-10">
        <h2 id="formula-title" className="rule-top pt-3 text-xl font-bold">
          {translate('formula')}
        </h2>
        <pre className="mt-4 overflow-x-auto bg-sunken p-4 font-mono whitespace-pre-wrap">
          <code>{`penalty = Σ weight × factor × (1 + log2(count) / 2)\nscore   = round(100 × e^(−penalty / ${decayConstant}))\nfactor  = ${bestPracticeFactor} | 1`}</code>
        </pre>
      </section>

      <section className="mt-10">
        <table className="data-table max-w-3xl">
          <caption>{translate('weights')}</caption>
          <thead>
            <tr>
              <th scope="col">{severityText('severity')}</th>
              <th scope="col">{translate('weight')}</th>
              <th scope="col">{translate('single')}</th>
            </tr>
          </thead>
          <tbody>
            {severities.map((severity) => (
              <tr key={severity}>
                <th scope="row">
                  <SeverityBadge severity={severity} label={severityNames[severity][locale]} />
                </th>
                <td className="font-mono">{severityWeights[severity]}</td>
                <td className="font-mono">{scoreWithOne(severity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="coverage-title" className="mt-10">
        <h2 id="coverage-title" className="rule-top pt-3 text-xl font-bold">
          {translate('coverageTitle')}
        </h2>
        <p className="mt-2 max-w-prose">{translate('coverageLead')}</p>
        <div
          className="scroll-region mt-4 border-0"
          role="region"
          aria-label={translate('coverageTable')}
          tabIndex={0}
        >
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{translate('criterion')}</th>
                <th scope="col">{translate('level')}</th>
                <th scope="col">{translate('rules')}</th>
              </tr>
            </thead>
            <tbody>
              {coveredCriteria.map(({ criterion, rules }) => (
                <tr key={criterion.number}>
                  <th scope="row">
                    <a href={criterion.url}>
                      {criterion.number} {criterion.name[locale]}
                    </a>
                  </th>
                  <td>{criterion.level}</td>
                  <td className="font-mono">{rules}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default MethodPage;

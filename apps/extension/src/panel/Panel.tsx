import { severityNames, toShareHash, type Issue, type Locale, type Report } from '@a11y-lens/core';
import { Button, Notice, ScoreRing } from '@a11y-lens/ui';
import { useState } from 'react';
import type { HighlightTarget } from '../content/highlighter';
import { IssueItem } from './IssueItem';
import { Settings } from './Settings';
import { loadWebUrl } from './settings-storage';
import { auditActiveTab, highlightAll, highlightOne, removeHighlights } from './tab-bridge';
import { texts } from './texts';

type State =
  Readonly<{ kind: 'idle' | 'scanning' | 'failed' }> | Readonly<{ kind: 'done'; report: Report }>;

const toTarget = (issue: Issue, selector: string, locale: Locale): HighlightTarget => ({
  selector,
  severity: issue.severity,
  label: `${severityNames[issue.severity][locale]}: ${issue.title[locale]}`,
});

const openOnWeb = async (report: Report): Promise<void> => {
  const webUrl = await loadWebUrl();
  await chrome.tabs.create({ url: `${webUrl}/report${toShareHash(report)}` });
};

export const Panel = ({ locale }: { locale: Locale }) => {
  const text = texts[locale];
  const [state, setState] = useState<State>({ kind: 'idle' });

  const scan = async (): Promise<void> => {
    setState({ kind: 'scanning' });
    try {
      setState({ kind: 'done', report: await auditActiveTab() });
    } catch {
      setState({ kind: 'failed' });
    }
  };

  const guard = (action: Promise<unknown>): void => {
    action.catch(() => setState({ kind: 'failed' }));
  };

  const showAll = (report: Report): void => {
    const targets = report.issues.flatMap((issue) =>
      issue.nodes.map((node) => toTarget(issue, node.selector, locale)),
    );
    guard(highlightAll(targets));
  };

  return (
    <main className="panel">
      <h1>{text.title}</h1>
      <Button variant="primary" unavailable={state.kind === 'scanning'} onClick={() => void scan()}>
        {state.kind === 'done' ? text.rescan : text.scan}
      </Button>
      <p role="status">
        {state.kind === 'scanning' ? text.scanning : ''}
        {state.kind === 'done' ? text.issues(state.report.issues.length) : ''}
      </p>
      {state.kind === 'failed' ? (
        <Notice tone="error" title={text.failed}>
          <p>{text.failedText}</p>
        </Notice>
      ) : null}
      {state.kind === 'done' ? (
        <>
          <section className="panel__score" aria-label={text.score(state.report.score.value)}>
            <ScoreRing
              value={state.report.score.value}
              label={text.score(state.report.score.value)}
              caption={text.caption}
              size={132}
            />
            <div className="panel__actions">
              <Button onClick={() => showAll(state.report)}>{text.highlight}</Button>
              <Button onClick={() => guard(removeHighlights())}>{text.clear}</Button>
              <Button variant="primary" onClick={() => guard(openOnWeb(state.report))}>
                {text.open}
              </Button>
            </div>
          </section>
          {state.report.issues.length === 0 ? <Notice tone="success" title={text.clean} /> : null}
          <ul className="panel__issues">
            {state.report.issues.map((issue) => (
              <IssueItem
                key={issue.ruleId}
                issue={issue}
                locale={locale}
                onShow={(selector) => guard(highlightOne(toTarget(issue, selector, locale)))}
              />
            ))}
          </ul>
        </>
      ) : null}
      <Settings locale={locale} />
    </main>
  );
};

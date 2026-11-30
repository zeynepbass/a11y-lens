'use client';

import type { IssueNode } from '@a11y-lens/core';
import { CodeBlock } from '@a11y-lens/ui';
import { useTranslations } from 'next-intl';

const isImageData = (value: string | undefined): value is string =>
  value?.startsWith('data:image/') ?? false;

export const IssueOccurrence = ({ node, index }: { node: IssueNode; index: number }) => {
  const translate = useTranslations('issues');
  return (
    <div className="grid gap-3 border-t border-line pt-4">
      <p>
        <strong>{translate('occurrence', { index })}</strong>
        {node.selector ? (
          <>
            {', '}
            {translate('selector')}: <code className="font-mono break-all">{node.selector}</code>
          </>
        ) : null}
      </p>
      {isImageData(node.snapshot) ? (
        <img
          src={node.snapshot}
          alt={translate('snapshot', { index })}
          className="max-h-80 w-auto max-w-full justify-self-start border border-line-strong object-contain"
        />
      ) : null}
      <CodeBlock title={translate('failing')} code={node.html} tone="bad" />
      {node.fix ? (
        <>
          <CodeBlock
            title={translate('fix')}
            code={node.fix}
            tone="good"
            copyLabel={translate('copy')}
            copiedLabel={translate('copied')}
          />
          {node.fix.includes('…') ? <p>{translate('fixPlaceholder')}</p> : null}
        </>
      ) : null}
    </div>
  );
};

'use client';

import { useState } from 'react';
import { Button } from './Button';
import { classNames } from './class-names';

type CodeBlockProps = {
  title: string;
  code: string;
  tone?: 'neutral' | 'bad' | 'good';
  copyLabel?: string;
  copiedLabel?: string;
};

export const CodeBlock = ({
  title,
  code,
  tone = 'neutral',
  copyLabel,
  copiedLabel,
}: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <figure
      className={classNames('al-code', tone !== 'neutral' && `al-code--${tone}`)}
      style={{ margin: 0 }}
    >
      <figcaption className="al-code__header">
        {title}
        {copyLabel ? (
          <Button variant="quiet" onClick={() => void copy()}>
            <span aria-live="polite">{copied ? copiedLabel : copyLabel}</span>
          </Button>
        ) : null}
      </figcaption>
      <pre>
        <code>{code}</code>
      </pre>
    </figure>
  );
};

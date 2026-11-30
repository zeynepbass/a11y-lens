'use client';

import { buildHeadingOutline, type HeadingNode, type Report } from '@a11y-lens/core';
import { Notice, Tag } from '@a11y-lens/ui';
import { useTranslations } from 'next-intl';

const HeadingBranch = ({ node }: { node: HeadingNode }) => {
  const translate = useTranslations('headings');
  return (
    <li>
      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <Tag>
          <span className="font-mono font-bold" aria-hidden="true">
            h{node.level}
          </span>
          <span className="al-visually-hidden">{translate('level', { level: node.level })}</span>
        </Tag>
        <span className="min-w-0 break-words">{node.text || <em>{translate('untitled')}</em>}</span>
        {node.problems.map((problem) => (
          <span key={problem} className="font-bold text-critical">
            <span aria-hidden="true">▲ </span>
            {translate(`problems.${problem}`, { expected: node.expectedLevel })}
          </span>
        ))}
      </span>
      {node.children.length > 0 ? (
        <ul>
          {node.children.map((child) => (
            <HeadingBranch key={child.index} node={child} />
          ))}
        </ul>
      ) : null}
    </li>
  );
};

export const HeadingsPanel = ({ report }: { report: Report }) => {
  const translate = useTranslations('headings');
  const outline = buildHeadingOutline(report.headings);

  return (
    <section aria-labelledby="headings-title" className="grid grid-cols-1 gap-6">
      <div>
        <h2 id="headings-title" className="text-[length:var(--text-xl)] font-bold">
          {translate('title')}
        </h2>
        <p className="mt-2 max-w-[70ch]">{translate('lead')}</p>
      </div>
      {outline.missingH1 ? <Notice tone="error" title={translate('missingH1')} /> : null}
      {outline.total === 0 ? (
        <p>{translate('empty')}</p>
      ) : (
        <>
          <p>{translate('summary', { total: outline.total, problems: outline.problemCount })}</p>
          <ul className="tree" aria-labelledby="headings-title">
            {outline.roots.map((node) => (
              <HeadingBranch key={node.index} node={node} />
            ))}
          </ul>
        </>
      )}
    </section>
  );
};

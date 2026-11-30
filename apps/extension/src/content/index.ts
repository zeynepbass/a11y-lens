import { axeTags } from '@a11y-lens/core/axe-tags';
import { installToolkit } from '@a11y-lens/scanner/page';
import axe from 'axe-core';
import type { RawAudit } from '../shared/audit';
import { clearHighlights, focusTarget, showHighlights } from './highlighter';

const maximumNodes = 100;

const audit = async (): Promise<RawAudit | null> => {
  clearHighlights();
  const startedAt = performance.now();
  installToolkit();
  const toolkit = window.a11yLensToolkit;
  if (!toolkit) return null;
  const results = await axe.run(document, {
    runOnly: { type: 'tag', values: [...axeTags] },
    resultTypes: ['violations'],
  });
  const info = toolkit.documentInfo();
  return {
    url: window.location.href,
    title: info.title,
    language: info.language,
    durationMs: Math.round(performance.now() - startedAt),
    axe: {
      engine: `axe-core ${results.testEngine.version}`,
      passCount: results.passes.length,
      reviewCount: results.incomplete.length,
      violations: results.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact ?? null,
        tags: violation.tags,
        help: violation.help,
        description: violation.description,
        nodes: violation.nodes.slice(0, maximumNodes).map((node) => ({
          html: node.html,
          target: node.target.map((part) => (typeof part === 'string' ? part : [...part])),
          any: node.any.map((check) => ({ data: check.data as unknown })),
        })),
      })),
    },
    headings: toolkit.collectHeadings(),
    images: toolkit.collectImages().map((image) => ({ ...image })),
    mouseOnly: toolkit.collectMouseOnly().map((element) => ({ ...element })),
  };
};

const api = { audit, clearHighlights, focusTarget, showHighlights };

export type ContentApi = typeof api;

declare global {
  interface Window {
    a11yLensContent?: ContentApi;
  }
}

window.a11yLensContent = api;

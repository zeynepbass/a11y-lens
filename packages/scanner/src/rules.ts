import { axeSummarySchema, axeTags, type AxeSummary } from '@a11y-lens/core';
import axe from 'axe-core';
import type { Page } from 'playwright-core';

declare global {
  interface Window {
    axe: typeof axe;
  }
}

const maximumNodesPerRule = 200;

const injectAxe = async (page: Page): Promise<void> => {
  const injections = page.frames().map(async (frame) => {
    try {
      await frame.evaluate(axe.source);
    } catch {
      return;
    }
  });
  await Promise.all(injections);
};

export const runRules = async (page: Page): Promise<AxeSummary> => {
  await injectAxe(page);
  const summary: unknown = await page.evaluate(
    async ([tags, limit]) => {
      const results = await window.axe.run(document, {
        runOnly: { type: 'tag', values: [...tags] },
        resultTypes: ['violations'],
        elementRef: false,
      });
      return {
        engine: `axe-core ${results.testEngine.version}`,
        passCount: results.passes.length,
        reviewCount: results.incomplete.length,
        violations: results.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          tags: violation.tags,
          help: violation.help,
          description: violation.description,
          nodes: violation.nodes.slice(0, limit).map((node) => ({
            html: node.html,
            target: node.target,
            any: node.any.map((check) => ({ data: check.data as unknown })),
          })),
        })),
      };
    },
    [axeTags, maximumNodesPerRule] as const,
  );
  return axeSummarySchema.parse(summary);
};

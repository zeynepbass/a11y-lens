import {
  boxSchema,
  detectFocusTrap,
  findFocusJumps,
  type KeyboardAudit,
  type LensFinding,
  type TabStop,
} from '@a11y-lens/core';
import type { Page } from 'playwright-core';
import { z } from 'zod';

const activeElementSchema = z.object({
  kind: z.enum(['element', 'frame', 'none']),
  selector: z.string(),
  html: z.string(),
  role: z.string(),
  name: z.string(),
  box: boxSchema,
  fixed: z.boolean(),
  positiveTabindex: z.boolean(),
  insideModal: z.boolean(),
  styleChanged: z.boolean(),
});

type Active = z.infer<typeof activeElementSchema>;

const maximumSteps = 120;
const maximumFrameSteps = 15;
const maximumPixelChecks = 15;
const pixelCheckPadding = 12;
const cycleRepeats = 4;

export type KeyboardResult = Readonly<{ audit: KeyboardAudit; findings: LensFinding[] }>;

const readActive = async (page: Page): Promise<Active> =>
  activeElementSchema.parse(await page.evaluate(() => window.a11yLensToolkit?.describeActive()));

const changesPixels = async (page: Page): Promise<boolean> => {
  const bounds = await page.evaluate(() => {
    const rectangle = document.activeElement?.getBoundingClientRect();
    return rectangle
      ? { x: rectangle.x, y: rectangle.y, width: rectangle.width, height: rectangle.height }
      : null;
  });
  const viewport = page.viewportSize() ?? { width: 1280, height: 800 };
  const x = Math.max(0, (bounds?.x ?? 0) - pixelCheckPadding);
  const y = Math.max(0, (bounds?.y ?? 0) - pixelCheckPadding);
  const width = Math.min(viewport.width - x, (bounds?.width ?? 0) + pixelCheckPadding * 2);
  const height = Math.min(viewport.height - y, (bounds?.height ?? 0) + pixelCheckPadding * 2);
  if (width <= 0 || height <= 0) return false;
  const clip = { x, y, width, height };
  const focused = await page.screenshot({ clip });
  await page.evaluate(() => window.a11yLensToolkit?.blurActive());
  const blurred = await page.screenshot({ clip });
  await page.evaluate(() => window.a11yLensToolkit?.refocus());
  return !focused.equals(blurred);
};

type Walk = Readonly<{
  visits: readonly (Active & { focusVisible: boolean })[];
  reachedEnd: boolean;
}>;

const hasRepeatedCycle = (selectors: readonly string[]): boolean => {
  const last = selectors.at(-1);
  return selectors.filter((selector) => selector === last).length >= cycleRepeats;
};

const walk = async (page: Page): Promise<Walk> => {
  const visits: (Active & { focusVisible: boolean })[] = [];
  const selectors: string[] = [];
  let frameSteps = 0;
  let pixelChecks = 0;

  for (let step = 0; step < maximumSteps; step += 1) {
    await page.keyboard.press('Tab');
    const active = await readActive(page);
    if (active.kind === 'none') return { visits, reachedEnd: true };
    if (active.kind === 'frame' && selectors.at(-1) === active.selector) {
      frameSteps += 1;
      if (frameSteps > maximumFrameSteps) return { visits, reachedEnd: true };
      continue;
    }
    frameSteps = 0;
    if (active.selector === selectors[0] && selectors.length > 1) {
      const unique = new Set(selectors);
      if (unique.size === selectors.length) return { visits, reachedEnd: true };
    }
    const alreadyVisited = selectors.includes(active.selector);
    selectors.push(active.selector);
    let focusVisible = active.styleChanged || active.kind === 'frame';
    if (!focusVisible && !alreadyVisited && pixelChecks < maximumPixelChecks) {
      pixelChecks += 1;
      focusVisible = await changesPixels(page);
    }
    visits.push({ ...active, focusVisible });
    if (hasRepeatedCycle(selectors)) return { visits, reachedEnd: active.insideModal };
  }
  return { visits, reachedEnd: true };
};

const uniqueVisits = (visits: Walk['visits']): Walk['visits'] => {
  const seen = new Set<string>();
  return visits.filter((visit) => {
    if (seen.has(visit.selector)) return false;
    seen.add(visit.selector);
    return true;
  });
};

export const analyzeWalk = (
  { visits, reachedEnd }: Walk,
  expectedCount: number,
): KeyboardResult => {
  const unique = uniqueVisits(visits);
  const stops: TabStop[] = unique.map((visit, position) => ({
    index: position + 1,
    selector: visit.selector,
    role: visit.role,
    name: visit.name,
    box: visit.box,
    fixed: visit.fixed,
    focusVisible: visit.focusVisible,
    positiveTabindex: visit.positiveTabindex,
  }));
  const trap = detectFocusTrap({
    selectors: visits.map((visit) => visit.selector),
    reachedEnd,
    expectedCount,
  });
  const jumps = findFocusJumps(stops);
  const toNode = ({ selector, html, box }: Active): LensFinding['nodes'][number] => ({
    selector,
    html,
    box,
  });
  const jumpTargets = new Set(jumps.map((jump) => jump.to));
  return {
    audit: { stops, expectedCount, reachedEnd: reachedEnd && trap.length === 0, trap, jumps },
    findings: [
      {
        ruleId: 'lens-focus-trap',
        severity: 'critical',
        nodes: unique.filter((visit) => trap.includes(visit.selector)).map(toNode),
      },
      {
        ruleId: 'lens-focus-invisible',
        severity: 'serious',
        nodes: unique.filter((visit) => !visit.focusVisible).map(toNode),
      },
      {
        ruleId: 'lens-focus-order',
        severity: 'moderate',
        nodes: unique.filter((_visit, position) => jumpTargets.has(position + 1)).map(toNode),
      },
    ],
  };
};

export const inspectKeyboard = async (page: Page): Promise<KeyboardResult> => {
  const expectedCount = z
    .number()
    .parse(await page.evaluate(() => window.a11yLensToolkit?.prepareKeyboardWalk()));
  return analyzeWalk(await walk(page), expectedCount);
};

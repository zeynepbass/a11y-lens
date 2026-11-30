import { boxSchema, type Box, type Issue, type Screenshot } from '@a11y-lens/core';
import type { BrowserContext, Page } from 'playwright-core';
import { z } from 'zod';

const maximumHeight = 8000;
const jpegQuality = 72;
const snapshotsPerIssue = 3;
const maximumSnapshots = 40;
const snapshotPadding = 20;
const maximumSnapshotWidth = 720;
const maximumSnapshotHeight = 420;

export const captureFullPage = async (
  page: Page,
  size: Readonly<{ width: number; height: number }>,
): Promise<Screenshot> => {
  const viewport = page.viewportSize() ?? { width: 1280, height: 800 };
  const width = Math.min(Math.max(size.width, viewport.width), 1600);
  const height = Math.min(Math.max(size.height, viewport.height), maximumHeight);
  const image = await page.screenshot({
    type: 'jpeg',
    quality: jpegQuality,
    fullPage: true,
    animations: 'disabled',
    clip: { x: 0, y: 0, width, height },
  });
  return { dataUrl: `data:image/jpeg;base64,${image.toString('base64')}`, width, height };
};

const locateNodes = async (page: Page, selectors: readonly string[]): Promise<(Box | null)[]> =>
  z
    .array(boxSchema.nullable())
    .parse(await page.evaluate((list) => window.a11yLensToolkit?.locate(list), [...selectors]));

export const attachBoxes = async (page: Page, issues: readonly Issue[]): Promise<Issue[]> => {
  const selectors = issues.flatMap((issue) => issue.nodes.map((node) => node.selector));
  const boxes = await locateNodes(page, selectors);
  let cursor = 0;
  return issues.map((issue) => ({
    ...issue,
    nodes: issue.nodes.map((node) => {
      const box = boxes[cursor];
      cursor += 1;
      return box ? { ...node, box } : node;
    }),
  }));
};

type Crop = Readonly<{ area: Box; target: Box }>;

const toCrop = (box: Box, image: Screenshot): Crop | undefined => {
  if (box.width < 1 || box.height < 1) return undefined;
  if (box.x >= image.width || box.y >= image.height) return undefined;
  const x = Math.max(0, box.x - snapshotPadding);
  const y = Math.max(0, box.y - snapshotPadding);
  const right = Math.min(image.width, box.x + box.width + snapshotPadding);
  const bottom = Math.min(image.height, box.y + box.height + snapshotPadding);
  const width = Math.min(right - x, maximumSnapshotWidth);
  const height = Math.min(bottom - y, maximumSnapshotHeight);
  if (width < 1 || height < 1) return undefined;
  return { area: { x, y, width, height }, target: box };
};

const cropImage = async (
  context: BrowserContext,
  image: Screenshot,
  crops: readonly Crop[],
): Promise<string[]> => {
  const page = await context.newPage();
  try {
    const result: unknown = await page.evaluate(
      async ([source, areas]) => {
        const picture = new Image();
        picture.src = source;
        await picture.decode();
        return areas.map(({ area, target }) => {
          const canvas = document.createElement('canvas');
          canvas.width = area.width;
          canvas.height = area.height;
          const pencil = canvas.getContext('2d');
          if (!pencil) return '';
          pencil.drawImage(
            picture,
            area.x,
            area.y,
            area.width,
            area.height,
            0,
            0,
            area.width,
            area.height,
          );
          pencil.lineWidth = 3;
          pencil.strokeStyle = '#1f4fd8';
          pencil.strokeRect(
            target.x - area.x - 3,
            target.y - area.y - 3,
            target.width + 6,
            target.height + 6,
          );
          return canvas.toDataURL('image/jpeg', 0.75);
        });
      },
      [image.dataUrl, crops] as const,
    );
    return z.array(z.string()).parse(result);
  } finally {
    await page.close();
  }
};

export const attachSnapshots = async (
  context: BrowserContext,
  image: Screenshot,
  issues: readonly Issue[],
): Promise<Issue[]> => {
  const crops: Crop[] = [];
  const slots = new Map<string, number>();
  issues.forEach((issue, issueIndex) => {
    issue.nodes.slice(0, snapshotsPerIssue).forEach((node, nodeIndex) => {
      const crop = node.box && toCrop(node.box, image);
      if (!crop || crops.length >= maximumSnapshots) return;
      slots.set(`${issueIndex}:${nodeIndex}`, crops.length);
      crops.push(crop);
    });
  });
  if (crops.length === 0) return [...issues];
  const pictures = await cropImage(context, image, crops);
  return issues.map((issue, issueIndex) => ({
    ...issue,
    nodes: issue.nodes.map((node, nodeIndex) => {
      const slot = slots.get(`${issueIndex}:${nodeIndex}`);
      const snapshot = slot === undefined ? undefined : pictures[slot];
      return snapshot ? { ...node, snapshot } : node;
    }),
  }));
};

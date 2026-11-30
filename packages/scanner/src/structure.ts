import {
  altRuleFor,
  classifyAlt,
  headingSchema,
  imageAuditSchema,
  boxSchema,
  type Heading,
  type ImageAudit,
  type LensFinding,
} from '@a11y-lens/core';
import type { Page } from 'playwright-core';
import { z } from 'zod';
import { installToolkit } from './page';

const documentInfoSchema = z.object({
  title: z.string(),
  language: z.string(),
  width: z.number(),
  height: z.number(),
});

const pageElementSchema = z.object({ selector: z.string(), html: z.string(), box: boxSchema });

const pageStructureSchema = z.object({
  info: documentInfoSchema,
  headings: z.array(headingSchema),
  images: z.array(imageAuditSchema.omit({ verdict: true }).extend({ html: z.string() })),
  mouseOnly: z.array(pageElementSchema),
});

export type PageStructure = Readonly<{
  info: z.infer<typeof documentInfoSchema>;
  headings: Heading[];
  images: ImageAudit[];
  findings: LensFinding[];
}>;

type RawImage = z.infer<typeof pageStructureSchema>['images'][number];

const altFindings = (images: readonly RawImage[]): LensFinding[] => {
  const byRule = new Map<string, RawImage[]>();
  for (const image of images) {
    const ruleId = altRuleFor(classifyAlt(image.alt));
    if (ruleId) byRule.set(ruleId, [...(byRule.get(ruleId) ?? []), image]);
  }
  return [...byRule].map(([ruleId, nodes]) => ({
    ruleId,
    severity: ruleId === 'lens-alt-redundant' ? 'minor' : 'serious',
    nodes: nodes.map(({ selector, html, box }) => ({ selector, html, box })),
  }));
};

export const toPageStructure = (raw: unknown): PageStructure => {
  const { info, headings, images, mouseOnly } = pageStructureSchema.parse(raw);
  return {
    info,
    headings,
    images: images.map(({ selector, source, alt, box }) => ({
      selector,
      source,
      alt,
      box,
      verdict: classifyAlt(alt),
    })),
    findings: [
      ...altFindings(images),
      { ruleId: 'lens-mouse-only', severity: 'critical', nodes: mouseOnly },
    ],
  };
};

export const inspectStructure = async (page: Page): Promise<PageStructure> => {
  await page.evaluate(installToolkit);
  const raw: unknown = await page.evaluate(() => {
    const toolkit = window.a11yLensToolkit;
    return (
      toolkit && {
        info: toolkit.documentInfo(),
        headings: toolkit.collectHeadings(),
        images: toolkit.collectImages(),
        mouseOnly: toolkit.collectMouseOnly(),
      }
    );
  });
  return toPageStructure(raw);
};

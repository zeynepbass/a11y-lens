import { reportSchema, type Report, type ScanStep } from '@a11y-lens/core';
import { fixtureHost, fixtures, fixtureUrl, readFixtureFile } from '@a11y-lens/fixtures';
import { beforeAll, describe, expect, it } from 'vitest';
import { scan } from '../src';

const scanFixture = (url: string, steps: ScanStep[]): Promise<Report> =>
  scan({
    url,
    source: 'web',
    network: 'guarded',
    virtualHosts: { [fixtureHost]: readFixtureFile },
    onStep: (step) => steps.push(step),
  });

describe.each(fixtures.map((fixture) => [fixture.id, fixture] as const))(
  'fixture %s',
  (id, fixture) => {
    const steps: ScanStep[] = [];
    let report: Report;

    beforeAll(async () => {
      report = await scanFixture(fixtureUrl(fixture), steps);
    });

    it('produces a valid report', () => {
      expect(reportSchema.safeParse(report).success).toBe(true);
      expect(report.screenshot?.dataUrl).toMatch(/^data:image\/jpeg;base64,/);
      expect(steps).toEqual([
        'launching',
        'opening',
        'rules',
        'structure',
        'screenshots',
        'keyboard',
        'scoring',
      ]);
    });

    it('finds the expected issues', () => {
      const found = report.issues.map((issue) => issue.ruleId);
      expect(found).toEqual(expect.arrayContaining([...fixture.expectedRules]));
    });

    it('walks the keyboard order', () => {
      expect(report.keyboard.stops.map((stop) => stop.index)).toEqual(
        report.keyboard.stops.map((_stop, position) => position + 1),
      );
    });

    if (id === 'accessible') {
      it('is flawless', () => {
        expect(report.issues).toEqual([]);
        expect(report.score.value).toBe(100);
        expect(report.keyboard.reachedEnd).toBe(true);
      });
    }

    if (id === 'keyboard') {
      it('names the trapped elements', () => {
        expect([...report.keyboard.trap].sort()).toEqual(['#gun', '#saat']);
        expect(report.keyboard.reachedEnd).toBe(false);
      });
    }

    if (id === 'contrast') {
      it('attaches colors, boxes and snapshots', () => {
        const issue = report.issues.find((candidate) => candidate.ruleId === 'color-contrast');
        expect(issue?.nodes.every((node) => node.contrast && node.box)).toBe(true);
        expect(issue?.nodes[0]?.snapshot).toMatch(/^data:image\/jpeg/);
      });
    }

    if (id === 'shop') {
      it('follows positive tabindex first', () => {
        expect(report.keyboard.stops[0]?.positiveTabindex).toBe(true);
        expect(report.keyboard.stops.length).toBeGreaterThan(8);
      });
    }
  },
);

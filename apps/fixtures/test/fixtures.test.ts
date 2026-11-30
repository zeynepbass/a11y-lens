import { describe, expect, it } from 'vitest';
import { findFixture, fixtureUrl, fixtures, readFixtureFile } from '../src';

describe('fixtures', () => {
  it.each(fixtures.map((fixture) => [fixture.id, fixture] as const))(
    '%s is bundled as html',
    (_id, fixture) => {
      const file = readFixtureFile(fixture.path);
      expect(file?.contentType).toContain('text/html');
      expect(file?.body.toString('utf8')).toContain('<!doctype html>');
      expect(fixtureUrl(fixture)).toBe(`http://fixtures.a11y-lens.test${fixture.path}`);
    },
  );

  it('finds fixtures by id', () => {
    expect(findFixture('shop')?.expectedRules).toContain('image-alt');
    expect(findFixture('missing')).toBeUndefined();
  });

  it('serves nothing outside of the bundle', () => {
    expect(readFixtureFile('/../package.json')).toBeUndefined();
  });
});

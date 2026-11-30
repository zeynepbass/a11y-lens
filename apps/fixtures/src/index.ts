import { z } from 'zod';
import bundle from './bundle.json';

export type Fixture = Readonly<{
  id: string;
  path: string;
  name: Readonly<{ tr: string; en: string }>;
  expectedRules: readonly string[];
}>;

const define = (id: string, tr: string, en: string, expectedRules: string): Fixture => ({
  id,
  path: `/${id}.html`,
  name: { tr, en },
  expectedRules: expectedRules === '' ? [] : expectedRules.split(' '),
});

export const fixtures: readonly Fixture[] = [
  define(
    'shop',
    'Kahve dükkânı',
    'Coffee shop',
    'color-contrast image-alt lens-alt-filename lens-alt-placeholder html-has-lang button-name link-name select-name meta-viewport lens-mouse-only lens-focus-invisible landmark-one-main region heading-order empty-heading page-has-heading-one tabindex label target-size',
  ),
  define('contrast', 'Kontrast', 'Contrast', 'color-contrast link-in-text-block'),
  define(
    'images',
    'Görseller',
    'Images',
    'image-alt lens-alt-filename lens-alt-placeholder lens-alt-redundant link-name svg-img-alt input-image-alt',
  ),
  define('headings', 'Başlıklar', 'Headings', 'heading-order empty-heading page-has-heading-one'),
  define(
    'keyboard',
    'Klavye',
    'Keyboard',
    'lens-focus-trap lens-focus-invisible lens-mouse-only tabindex scrollable-region-focusable',
  ),
  define(
    'forms',
    'Formlar',
    'Forms',
    'label select-name button-name autocomplete-valid form-field-multiple-labels',
  ),
  define(
    'landmarks',
    'Bölgeler',
    'Landmarks',
    'landmark-one-main document-title html-has-lang list frame-title aria-roles aria-hidden-focus landmark-unique',
  ),
  define('accessible', 'Erişilebilir sürüm', 'Accessible version', ''),
];

export type FixtureFile = Readonly<{ contentType: string; body: Buffer }>;

const bundleSchema = z.record(
  z.string(),
  z.object({ contentType: z.string(), base64: z.string() }),
);

const files = new Map(Object.entries(bundleSchema.parse(bundle)));

export const findFixture = (id: string): Fixture | undefined =>
  fixtures.find((fixture) => fixture.id === id);

export const readFixtureFile = (path: string): FixtureFile | undefined => {
  const file = files.get(path);
  return file && { contentType: file.contentType, body: Buffer.from(file.base64, 'base64') };
};

export const fixtureHost = 'fixtures.a11y-lens.test';

export const fixtureUrl = (fixture: Fixture): string => `http://${fixtureHost}${fixture.path}`;

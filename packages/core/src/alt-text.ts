export const altVerdicts = [
  'missing',
  'empty',
  'filename',
  'placeholder',
  'redundant',
  'too-long',
  'ok',
] as const;

export type AltVerdict = (typeof altVerdicts)[number];

export const maximumAltLength = 150;

const filenamePattern =
  /^[^\s]*\.(jpe?g|png|gif|webp|avif|svg|bmp|tiff?|heic)$|^(img|dsc|dscn|pict|screenshot|ekran)[-_ ]?\d{2,}$/i;

const placeholderWords = new Set([
  'alt',
  'alt text',
  'banner',
  'foto',
  'fotoğraf',
  'görsel',
  'graphic',
  'icon',
  'ikon',
  'image',
  'img',
  'logo',
  'photo',
  'pic',
  'picture',
  'placeholder',
  'resim',
  'spacer',
  'untitled',
]);

const redundantPattern =
  /^(an?\s+)?(image|photo|picture|graphic|icon)\s+of\s|\s(resmi|görseli|fotoğrafı)$/i;

const normalize = (alt: string): string =>
  alt
    .trim()
    .replace(/[\s_-]+/g, ' ')
    .replace(/\s*\d+$/, '')
    .toLocaleLowerCase('tr');

const normalizeAscii = (alt: string): string => normalize(alt.toLowerCase());

export const classifyAlt = (alt: string | null): AltVerdict => {
  if (alt === null) return 'missing';
  const text = alt.trim();
  if (text === '') return 'empty';
  if (filenamePattern.test(text)) return 'filename';
  if (placeholderWords.has(normalize(text)) || placeholderWords.has(normalizeAscii(text))) {
    return 'placeholder';
  }
  if (redundantPattern.test(text)) return 'redundant';
  if (text.length > maximumAltLength) return 'too-long';
  return 'ok';
};

export const altRuleIds = {
  filename: 'lens-alt-filename',
  placeholder: 'lens-alt-placeholder',
  redundant: 'lens-alt-redundant',
} as const;

export const altRuleFor = (verdict: AltVerdict): string | undefined =>
  verdict === 'filename' || verdict === 'placeholder' || verdict === 'redundant'
    ? altRuleIds[verdict]
    : undefined;

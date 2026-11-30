import { suggestContrastFixes, isLargeText } from './contrast';
import type { ContrastData } from './report';
import { findRule } from './rules';

type Patch = (html: string) => string;

const openingTag = /^<([a-z][\w-]*)([^>]*?)(\/?)>/i;

const setAttribute =
  (name: string, value: string): Patch =>
  (html) =>
    html.replace(openingTag, (_match, tag: string, attributes: string, closing: string) => {
      const cleaned = attributes
        .replace(new RegExp(`\\s${name}(=("[^"]*"|'[^']*'|[^\\s>]+))?(?=\\s|$)`, 'i'), '')
        .trimEnd();
      return `<${tag}${cleaned} ${name}="${value}"${closing}>`;
    });

const replaceTag =
  (target: string): Patch =>
  (html) =>
    html.replace(/^<[a-z][\w-]*/i, `<${target}`).replace(/<\/[a-z][\w-]*>\s*$/i, `</${target}>`);

const chain =
  (...patches: readonly Patch[]): Patch =>
  (html) =>
    patches.reduce((current, patch) => patch(current), html);

const prependLabel: Patch = (html) =>
  `<label for="alan">Etiket</label>\n${setAttribute('id', 'alan')(html)}`;

const patches: Readonly<Record<string, Patch>> = {
  'image-alt': setAttribute('alt', '…'),
  'input-image-alt': setAttribute('alt', '…'),
  'area-alt': setAttribute('alt', '…'),
  'lens-alt-filename': setAttribute('alt', '…'),
  'lens-alt-placeholder': setAttribute('alt', '…'),
  'html-has-lang': setAttribute('lang', 'tr'),
  'html-lang-valid': setAttribute('lang', 'tr'),
  'button-name': setAttribute('aria-label', '…'),
  'link-name': setAttribute('aria-label', '…'),
  'svg-img-alt': setAttribute('aria-label', '…'),
  'role-img-alt': setAttribute('aria-label', '…'),
  'frame-title': setAttribute('title', '…'),
  tabindex: setAttribute('tabindex', '0'),
  label: prependLabel,
  'select-name': prependLabel,
  'lens-mouse-only': chain(replaceTag('button'), setAttribute('type', 'button')),
};

const contrastPatch = (html: string, contrast: ContrastData): string | undefined => {
  const large = isLargeText(contrast.fontSize, contrast.fontWeight);
  const fix = suggestContrastFixes(contrast.foreground, contrast.background, large)[0];
  const color = fix?.foreground?.color;
  if (color) return setAttribute('style', `color: ${color}`)(html);
  const background = fix?.background?.color;
  return background ? setAttribute('style', `background-color: ${background}`)(html) : undefined;
};

export const suggestMarkupFix = (
  ruleId: string,
  html: string,
  contrast?: ContrastData,
): string | undefined => {
  if (ruleId === 'color-contrast' && contrast) return contrastPatch(html, contrast);
  const patch = patches[ruleId];
  if (!patch || !openingTag.test(html)) return undefined;
  return patch(html);
};

export const exampleFor = (ruleId: string): string => findRule(ruleId)?.example ?? '';

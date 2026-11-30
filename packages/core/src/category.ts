import type { LocalizedText } from './localized';

export const categories = [
  'contrast',
  'text-alternatives',
  'headings',
  'keyboard',
  'landmarks',
  'forms',
  'names',
  'structure',
  'media',
  'language',
] as const;

export type Category = (typeof categories)[number];

export const categoryNames: Readonly<Record<Category, LocalizedText>> = {
  contrast: { tr: 'Kontrast ve renk', en: 'Contrast and color' },
  'text-alternatives': { tr: 'Alternatif metin', en: 'Text alternatives' },
  headings: { tr: 'Başlık hiyerarşisi', en: 'Heading hierarchy' },
  keyboard: { tr: 'Klavye erişimi', en: 'Keyboard access' },
  landmarks: { tr: 'Landmark bölgeleri', en: 'Landmarks' },
  forms: { tr: 'Form etiketleri', en: 'Form labels' },
  names: { tr: 'Ad, rol ve değer', en: 'Name, role and value' },
  structure: { tr: 'Yapı ve anlam', en: 'Structure and semantics' },
  media: { tr: 'Medya ve hareket', en: 'Media and motion' },
  language: { tr: 'Dil', en: 'Language' },
};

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

export const categoryNames: Readonly<Record<Category, string>> = {
  contrast: 'Kontrast ve renk',
  'text-alternatives': 'Alternatif metin',
  headings: 'Başlık hiyerarşisi',
  keyboard: 'Klavye erişimi',
  landmarks: 'Landmark bölgeleri',
  forms: 'Form etiketleri',
  names: 'Ad, rol ve değer',
  structure: 'Yapı ve anlam',
  media: 'Medya ve hareket',
  language: 'Dil',
};

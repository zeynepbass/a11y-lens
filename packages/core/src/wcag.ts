export const principles = ['perceivable', 'operable', 'understandable', 'robust'] as const;
export type Principle = (typeof principles)[number];

export type ConformanceLevel = 'A' | 'AA' | 'AAA';

export type Criterion = Readonly<{
  number: string;
  level: ConformanceLevel;
  principle: Principle;
  name: string;
  url: string;
}>;

const principleByPrefix: Readonly<Record<string, Principle>> = {
  '1': 'perceivable',
  '2': 'operable',
  '3': 'understandable',
  '4': 'robust',
};

type Row = readonly [number: string, level: ConformanceLevel, slug: string, name: string];

const rows: readonly Row[] = [
  ['1.1.1', 'A', 'non-text-content', 'Metin Dışı İçerik'],
  [
    '1.2.1',
    'A',
    'audio-only-and-video-only-prerecorded',
    'Yalnızca Ses ve Yalnızca Video (Önceden Kaydedilmiş)',
  ],
  ['1.2.2', 'A', 'captions-prerecorded', 'Altyazılar (Önceden Kaydedilmiş)'],
  [
    '1.2.3',
    'A',
    'audio-description-or-media-alternative-prerecorded',
    'Sesli Betimleme veya Medya Alternatifi',
  ],
  ['1.2.4', 'AA', 'captions-live', 'Altyazılar (Canlı)'],
  ['1.2.5', 'AA', 'audio-description-prerecorded', 'Sesli Betimleme (Önceden Kaydedilmiş)'],
  ['1.3.1', 'A', 'info-and-relationships', 'Bilgi ve İlişkiler'],
  ['1.3.2', 'A', 'meaningful-sequence', 'Anlamlı Sıralama'],
  ['1.3.3', 'A', 'sensory-characteristics', 'Duyusal Özellikler'],
  ['1.3.4', 'AA', 'orientation', 'Yönlendirme'],
  ['1.3.5', 'AA', 'identify-input-purpose', 'Girdi Amacını Belirleme'],
  ['1.4.1', 'A', 'use-of-color', 'Renk Kullanımı'],
  ['1.4.2', 'A', 'audio-control', 'Ses Kontrolü'],
  ['1.4.3', 'AA', 'contrast-minimum', 'Kontrast (Asgari)'],
  ['1.4.4', 'AA', 'resize-text', 'Metni Yeniden Boyutlandırma'],
  ['1.4.5', 'AA', 'images-of-text', 'Metin Görselleri'],
  ['1.4.6', 'AAA', 'contrast-enhanced', 'Kontrast (Gelişmiş)'],
  ['1.4.10', 'AA', 'reflow', 'Yeniden Akış'],
  ['1.4.11', 'AA', 'non-text-contrast', 'Metin Dışı Kontrast'],
  ['1.4.12', 'AA', 'text-spacing', 'Metin Aralığı'],
  ['1.4.13', 'AA', 'content-on-hover-or-focus', 'Üzerine Gelince veya Odakta Beliren İçerik'],
  ['2.1.1', 'A', 'keyboard', 'Klavye'],
  ['2.1.2', 'A', 'no-keyboard-trap', 'Klavye Tuzağı Yok'],
  ['2.1.3', 'AAA', 'keyboard-no-exception', 'Klavye (İstisnasız)'],
  ['2.1.4', 'A', 'character-key-shortcuts', 'Karakter Tuşu Kısayolları'],
  ['2.2.1', 'A', 'timing-adjustable', 'Ayarlanabilir Zamanlama'],
  ['2.2.2', 'A', 'pause-stop-hide', 'Duraklat, Durdur, Gizle'],
  ['2.2.4', 'AAA', 'interruptions', 'Kesintiler'],
  ['2.3.1', 'A', 'three-flashes-or-below-threshold', 'Üç Yanıp Sönme veya Eşik Altı'],
  ['2.4.1', 'A', 'bypass-blocks', 'Blokları Atlama'],
  ['2.4.2', 'A', 'page-titled', 'Sayfa Başlığı'],
  ['2.4.3', 'A', 'focus-order', 'Odak Sırası'],
  ['2.4.4', 'A', 'link-purpose-in-context', 'Bağlantı Amacı (Bağlam İçinde)'],
  ['2.4.5', 'AA', 'multiple-ways', 'Birden Çok Yol'],
  ['2.4.6', 'AA', 'headings-and-labels', 'Başlıklar ve Etiketler'],
  ['2.4.7', 'AA', 'focus-visible', 'Görünür Odak'],
  ['2.4.9', 'AAA', 'link-purpose-link-only', 'Bağlantı Amacı (Yalnızca Bağlantı)'],
  ['2.4.11', 'AA', 'focus-not-obscured-minimum', 'Odak Örtülmemiş (Asgari)'],
  ['2.5.1', 'A', 'pointer-gestures', 'İşaretçi Hareketleri'],
  ['2.5.2', 'A', 'pointer-cancellation', 'İşaretçi İptali'],
  ['2.5.3', 'A', 'label-in-name', 'Ad İçinde Etiket'],
  ['2.5.4', 'A', 'motion-actuation', 'Hareketle Çalıştırma'],
  ['2.5.7', 'AA', 'dragging-movements', 'Sürükleme Hareketleri'],
  ['2.5.8', 'AA', 'target-size-minimum', 'Hedef Boyutu (Asgari)'],
  ['3.1.1', 'A', 'language-of-page', 'Sayfanın Dili'],
  ['3.1.2', 'AA', 'language-of-parts', 'Bölümlerin Dili'],
  ['3.2.1', 'A', 'on-focus', 'Odaklanıldığında'],
  ['3.2.2', 'A', 'on-input', 'Girdi Yapıldığında'],
  ['3.2.3', 'AA', 'consistent-navigation', 'Tutarlı Gezinme'],
  ['3.2.4', 'AA', 'consistent-identification', 'Tutarlı Tanımlama'],
  ['3.2.6', 'A', 'consistent-help', 'Tutarlı Yardım'],
  ['3.3.1', 'A', 'error-identification', 'Hata Tanımlama'],
  ['3.3.2', 'A', 'labels-or-instructions', 'Etiketler veya Yönergeler'],
  ['3.3.3', 'AA', 'error-suggestion', 'Hata Önerisi'],
  ['3.3.4', 'AA', 'error-prevention-legal-financial-data', 'Hata Önleme (Hukuki, Mali, Veri)'],
  ['3.3.7', 'A', 'redundant-entry', 'Tekrarlanan Giriş'],
  ['3.3.8', 'AA', 'accessible-authentication-minimum', 'Erişilebilir Kimlik Doğrulama (Asgari)'],
  ['4.1.2', 'A', 'name-role-value', 'Ad, Rol, Değer'],
  ['4.1.3', 'AA', 'status-messages', 'Durum Mesajları'],
];

export const criteria: readonly Criterion[] = rows.map(([number, level, slug, name]) => ({
  number,
  level,
  principle: principleByPrefix[number.charAt(0)] ?? 'robust',
  name,
  url: `https://www.w3.org/WAI/WCAG22/Understanding/${slug}.html`,
}));

const criteriaByNumber = new Map(criteria.map((criterion) => [criterion.number, criterion]));

export const findCriterion = (number: string): Criterion | undefined =>
  criteriaByNumber.get(number);

export const criterionFromTag = (tag: string): string | undefined => {
  const match = /^wcag([1-4])(\d)(\d{1,2})$/.exec(tag);
  if (!match) return undefined;
  return `${match[1]}.${match[2]}.${match[3]}`;
};

export const criteriaFromTags = (tags: readonly string[]): string[] =>
  tags
    .map(criterionFromTag)
    .filter((number): number is string => number !== undefined && criteriaByNumber.has(number));

export const principleOf = (numbers: readonly string[]): Principle =>
  numbers.map(findCriterion).find((criterion) => criterion !== undefined)?.principle ?? 'robust';

export const principleNames: Readonly<Record<Principle, string>> = {
  perceivable: 'Algılanabilir',
  operable: 'İşletilebilir',
  understandable: 'Anlaşılabilir',
  robust: 'Sağlam',
};

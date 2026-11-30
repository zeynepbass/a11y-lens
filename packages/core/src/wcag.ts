import type { LocalizedText } from './localized';

export const principles = ['perceivable', 'operable', 'understandable', 'robust'] as const;
export type Principle = (typeof principles)[number];

export type ConformanceLevel = 'A' | 'AA' | 'AAA';

export type Criterion = Readonly<{
  number: string;
  level: ConformanceLevel;
  principle: Principle;
  name: LocalizedText;
  url: string;
}>;

const principleByPrefix: Readonly<Record<string, Principle>> = {
  '1': 'perceivable',
  '2': 'operable',
  '3': 'understandable',
  '4': 'robust',
};

type Row = readonly [number: string, level: ConformanceLevel, slug: string, en: string, tr: string];

const rows: readonly Row[] = [
  ['1.1.1', 'A', 'non-text-content', 'Non-text Content', 'Metin Dışı İçerik'],
  [
    '1.2.1',
    'A',
    'audio-only-and-video-only-prerecorded',
    'Audio-only and Video-only (Prerecorded)',
    'Yalnızca Ses ve Yalnızca Video (Önceden Kaydedilmiş)',
  ],
  [
    '1.2.2',
    'A',
    'captions-prerecorded',
    'Captions (Prerecorded)',
    'Altyazılar (Önceden Kaydedilmiş)',
  ],
  [
    '1.2.3',
    'A',
    'audio-description-or-media-alternative-prerecorded',
    'Audio Description or Media Alternative',
    'Sesli Betimleme veya Medya Alternatifi',
  ],
  ['1.2.4', 'AA', 'captions-live', 'Captions (Live)', 'Altyazılar (Canlı)'],
  [
    '1.2.5',
    'AA',
    'audio-description-prerecorded',
    'Audio Description (Prerecorded)',
    'Sesli Betimleme (Önceden Kaydedilmiş)',
  ],
  ['1.3.1', 'A', 'info-and-relationships', 'Info and Relationships', 'Bilgi ve İlişkiler'],
  ['1.3.2', 'A', 'meaningful-sequence', 'Meaningful Sequence', 'Anlamlı Sıralama'],
  ['1.3.3', 'A', 'sensory-characteristics', 'Sensory Characteristics', 'Duyusal Özellikler'],
  ['1.3.4', 'AA', 'orientation', 'Orientation', 'Yönlendirme'],
  ['1.3.5', 'AA', 'identify-input-purpose', 'Identify Input Purpose', 'Girdi Amacını Belirleme'],
  ['1.4.1', 'A', 'use-of-color', 'Use of Color', 'Renk Kullanımı'],
  ['1.4.2', 'A', 'audio-control', 'Audio Control', 'Ses Kontrolü'],
  ['1.4.3', 'AA', 'contrast-minimum', 'Contrast (Minimum)', 'Kontrast (Asgari)'],
  ['1.4.4', 'AA', 'resize-text', 'Resize Text', 'Metni Yeniden Boyutlandırma'],
  ['1.4.5', 'AA', 'images-of-text', 'Images of Text', 'Metin Görselleri'],
  ['1.4.6', 'AAA', 'contrast-enhanced', 'Contrast (Enhanced)', 'Kontrast (Gelişmiş)'],
  ['1.4.10', 'AA', 'reflow', 'Reflow', 'Yeniden Akış'],
  ['1.4.11', 'AA', 'non-text-contrast', 'Non-text Contrast', 'Metin Dışı Kontrast'],
  ['1.4.12', 'AA', 'text-spacing', 'Text Spacing', 'Metin Aralığı'],
  [
    '1.4.13',
    'AA',
    'content-on-hover-or-focus',
    'Content on Hover or Focus',
    'Üzerine Gelince veya Odakta Beliren İçerik',
  ],
  ['2.1.1', 'A', 'keyboard', 'Keyboard', 'Klavye'],
  ['2.1.2', 'A', 'no-keyboard-trap', 'No Keyboard Trap', 'Klavye Tuzağı Yok'],
  ['2.1.3', 'AAA', 'keyboard-no-exception', 'Keyboard (No Exception)', 'Klavye (İstisnasız)'],
  ['2.1.4', 'A', 'character-key-shortcuts', 'Character Key Shortcuts', 'Karakter Tuşu Kısayolları'],
  ['2.2.1', 'A', 'timing-adjustable', 'Timing Adjustable', 'Ayarlanabilir Zamanlama'],
  ['2.2.2', 'A', 'pause-stop-hide', 'Pause, Stop, Hide', 'Duraklat, Durdur, Gizle'],
  ['2.2.4', 'AAA', 'interruptions', 'Interruptions', 'Kesintiler'],
  [
    '2.3.1',
    'A',
    'three-flashes-or-below-threshold',
    'Three Flashes or Below Threshold',
    'Üç Yanıp Sönme veya Eşik Altı',
  ],
  ['2.4.1', 'A', 'bypass-blocks', 'Bypass Blocks', 'Blokları Atlama'],
  ['2.4.2', 'A', 'page-titled', 'Page Titled', 'Sayfa Başlığı'],
  ['2.4.3', 'A', 'focus-order', 'Focus Order', 'Odak Sırası'],
  [
    '2.4.4',
    'A',
    'link-purpose-in-context',
    'Link Purpose (In Context)',
    'Bağlantı Amacı (Bağlam İçinde)',
  ],
  ['2.4.5', 'AA', 'multiple-ways', 'Multiple Ways', 'Birden Çok Yol'],
  ['2.4.6', 'AA', 'headings-and-labels', 'Headings and Labels', 'Başlıklar ve Etiketler'],
  ['2.4.7', 'AA', 'focus-visible', 'Focus Visible', 'Görünür Odak'],
  [
    '2.4.9',
    'AAA',
    'link-purpose-link-only',
    'Link Purpose (Link Only)',
    'Bağlantı Amacı (Yalnızca Bağlantı)',
  ],
  [
    '2.4.11',
    'AA',
    'focus-not-obscured-minimum',
    'Focus Not Obscured (Minimum)',
    'Odak Örtülmemiş (Asgari)',
  ],
  ['2.5.1', 'A', 'pointer-gestures', 'Pointer Gestures', 'İşaretçi Hareketleri'],
  ['2.5.2', 'A', 'pointer-cancellation', 'Pointer Cancellation', 'İşaretçi İptali'],
  ['2.5.3', 'A', 'label-in-name', 'Label in Name', 'Ad İçinde Etiket'],
  ['2.5.4', 'A', 'motion-actuation', 'Motion Actuation', 'Hareketle Çalıştırma'],
  ['2.5.7', 'AA', 'dragging-movements', 'Dragging Movements', 'Sürükleme Hareketleri'],
  ['2.5.8', 'AA', 'target-size-minimum', 'Target Size (Minimum)', 'Hedef Boyutu (Asgari)'],
  ['3.1.1', 'A', 'language-of-page', 'Language of Page', 'Sayfanın Dili'],
  ['3.1.2', 'AA', 'language-of-parts', 'Language of Parts', 'Bölümlerin Dili'],
  ['3.2.1', 'A', 'on-focus', 'On Focus', 'Odaklanıldığında'],
  ['3.2.2', 'A', 'on-input', 'On Input', 'Girdi Yapıldığında'],
  ['3.2.3', 'AA', 'consistent-navigation', 'Consistent Navigation', 'Tutarlı Gezinme'],
  ['3.2.4', 'AA', 'consistent-identification', 'Consistent Identification', 'Tutarlı Tanımlama'],
  ['3.2.6', 'A', 'consistent-help', 'Consistent Help', 'Tutarlı Yardım'],
  ['3.3.1', 'A', 'error-identification', 'Error Identification', 'Hata Tanımlama'],
  ['3.3.2', 'A', 'labels-or-instructions', 'Labels or Instructions', 'Etiketler veya Yönergeler'],
  ['3.3.3', 'AA', 'error-suggestion', 'Error Suggestion', 'Hata Önerisi'],
  [
    '3.3.4',
    'AA',
    'error-prevention-legal-financial-data',
    'Error Prevention (Legal, Financial, Data)',
    'Hata Önleme (Hukuki, Mali, Veri)',
  ],
  ['3.3.7', 'A', 'redundant-entry', 'Redundant Entry', 'Tekrarlanan Giriş'],
  [
    '3.3.8',
    'AA',
    'accessible-authentication-minimum',
    'Accessible Authentication (Minimum)',
    'Erişilebilir Kimlik Doğrulama (Asgari)',
  ],
  ['4.1.2', 'A', 'name-role-value', 'Name, Role, Value', 'Ad, Rol, Değer'],
  ['4.1.3', 'AA', 'status-messages', 'Status Messages', 'Durum Mesajları'],
];

export const criteria: readonly Criterion[] = rows.map(([number, level, slug, en, tr]) => ({
  number,
  level,
  principle: principleByPrefix[number.charAt(0)] ?? 'robust',
  name: { tr, en },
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

export const principleNames: Readonly<Record<Principle, LocalizedText>> = {
  perceivable: { tr: 'Algılanabilir', en: 'Perceivable' },
  operable: { tr: 'İşletilebilir', en: 'Operable' },
  understandable: { tr: 'Anlaşılabilir', en: 'Understandable' },
  robust: { tr: 'Sağlam', en: 'Robust' },
};

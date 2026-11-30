import type { Locale } from '@a11y-lens/core';

export const texts = {
  tr: {
    title: 'Erişilebilirlik denetimi',
    scan: 'Bu sekmeyi tara',
    scanning: 'Kurallar çalışıyor',
    rescan: 'Yeniden tara',
    failed: 'Bu sayfa taranamadı',
    failedText:
      'Araç çubuğundaki a11y-lens simgesine bu sekmede bir kez tıklayın. Tarayıcının kendi sayfaları taranamaz.',
    score: (value: number) => `Skor 100 üzerinden ${value}`,
    caption: '/ 100',
    issues: (count: number) => `${count} sorun türü`,
    clean: 'Otomatik denetim sorun bulamadı',
    highlight: 'Sorunları sayfada göster',
    clear: 'İşaretleri kaldır',
    show: 'Sayfada göster',
    elements: (count: number) => `${count} öğe`,
    more: (count: number) => `${count} öğe daha`,
    open: 'Raporu web’de aç',
    settings: 'Ayarlar',
    webUrl: 'Web uygulamasının adresi',
    webUrlError: 'http ya da https ile başlayan bir adres girin',
    save: 'Kaydet',
    saved: 'Kaydedildi',
  },
  en: {
    title: 'Accessibility audit',
    scan: 'Scan this tab',
    scanning: 'Running the rules',
    rescan: 'Scan again',
    failed: 'This page could not be scanned',
    failedText:
      'Click the a11y-lens icon in the toolbar once on this tab. Browser pages cannot be scanned.',
    score: (value: number) => `Score ${value} out of 100`,
    caption: '/ 100',
    issues: (count: number) => `${count} issue types`,
    clean: 'Automated checks found no issues',
    highlight: 'Show issues on the page',
    clear: 'Remove highlights',
    show: 'Show on page',
    elements: (count: number) => `${count} elements`,
    more: (count: number) => `${count} more elements`,
    open: 'Open report on the web',
    settings: 'Settings',
    webUrl: 'Address of the web app',
    webUrlError: 'Enter an address that starts with http or https',
    save: 'Save',
    saved: 'Saved',
  },
} as const;

export const detectLocale = (language: string): Locale =>
  language.toLowerCase().startsWith('tr') ? 'tr' : 'en';

import { defineRules } from './define';

export const formRules = defineRules('forms', {
  label: {
    criteria: '4.1.2 1.3.1',
    groups: 'blind voice cognitive',
    tr: [
      'Form alanının etiketi yok',
      'Ekran okuyucu bu alana ne yazılacağını söyleyemez; sesli komutla da alana ulaşılamaz. Placeholder etiket yerine geçmez.',
    ],
    en: [
      'Form field has no label',
      'A screen reader cannot say what to enter, and speech input cannot target the field. A placeholder is not a label.',
    ],
    example: '<label for="eposta">E-posta</label>\n<input id="eposta" type="email">',
  },
  'select-name': {
    criteria: '4.1.2',
    groups: 'blind voice',
    tr: ['Açılır listenin adı yok', 'Seçim listesinin neyi seçtirdiği bildirilmiyor.'],
    en: ['Select has no name', 'Nothing explains what this select element is for.'],
    example: '<label for="sehir">Şehir</label>\n<select id="sehir">…</select>',
  },
  'label-title-only': {
    criteria: '3.3.2',
    groups: 'lowVision cognitive',
    bestPractice: true,
    tr: [
      'Alanın görünür etiketi yok',
      'Yalnızca title ya da aria-describedby ile etiketlenen alanın ne olduğu ekranda görünmüyor.',
    ],
    en: [
      'Field has no visible label',
      'The field is labelled only through title or aria-describedby, so nothing is visible on screen.',
    ],
    example: '<label for="telefon">Telefon</label>\n<input id="telefon" type="tel">',
  },
  'form-field-multiple-labels': {
    criteria: '3.3.2',
    groups: 'blind',
    tr: [
      'Alanın birden fazla etiketi var',
      'Yardımcı teknolojiler bu etiketlerden hangisini okuyacağı konusunda tutarsız davranır.',
    ],
    en: [
      'Field has multiple labels',
      'Assistive technologies are inconsistent about which of these labels they announce.',
    ],
    example: '<label for="ad">Ad soyad</label>\n<input id="ad">',
  },
  'autocomplete-valid': {
    criteria: '1.3.5',
    groups: 'cognitive motor',
    tr: [
      'autocomplete değeri geçersiz',
      'Doğru değer verilirse tarayıcı alanı kullanıcı yerine doldurabilir.',
    ],
    en: [
      'autocomplete value is invalid',
      'With a correct value the browser can fill the field on behalf of the user.',
    ],
    example: '<input type="email" autocomplete="email">',
  },
});

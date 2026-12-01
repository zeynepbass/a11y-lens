import { defineRules } from './define';

export const formRules = defineRules('forms', {
  label: {
    criteria: '4.1.2 1.3.1',
    groups: 'blind voice cognitive',
    text: [
      'Form alanının etiketi yok',
      'Ekran okuyucu bu alana ne yazılacağını söyleyemez; sesli komutla da alana ulaşılamaz. Placeholder etiket yerine geçmez.',
    ],
    example: '<label for="eposta">E-posta</label>\n<input id="eposta" type="email">',
  },
  'select-name': {
    criteria: '4.1.2',
    groups: 'blind voice',
    text: ['Açılır listenin adı yok', 'Seçim listesinin neyi seçtirdiği bildirilmiyor.'],
    example: '<label for="sehir">Şehir</label>\n<select id="sehir">…</select>',
  },
  'label-title-only': {
    criteria: '3.3.2',
    groups: 'lowVision cognitive',
    bestPractice: true,
    text: [
      'Alanın görünür etiketi yok',
      'Yalnızca title ya da aria-describedby ile etiketlenen alanın ne olduğu ekranda görünmüyor.',
    ],
    example: '<label for="telefon">Telefon</label>\n<input id="telefon" type="tel">',
  },
  'form-field-multiple-labels': {
    criteria: '3.3.2',
    groups: 'blind',
    text: [
      'Alanın birden fazla etiketi var',
      'Yardımcı teknolojiler bu etiketlerden hangisini okuyacağı konusunda tutarsız davranır.',
    ],
    example: '<label for="ad">Ad soyad</label>\n<input id="ad">',
  },
  'autocomplete-valid': {
    criteria: '1.3.5',
    groups: 'cognitive motor',
    text: [
      'autocomplete değeri geçersiz',
      'Doğru değer verilirse tarayıcı alanı kullanıcı yerine doldurabilir.',
    ],
    example: '<input type="email" autocomplete="email">',
  },
});

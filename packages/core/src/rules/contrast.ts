import { defineRules } from './define';

export const contrastRules = defineRules('contrast', {
  'color-contrast': {
    criteria: '1.4.3',
    groups: 'lowVision colorBlind',
    tr: [
      'Metin kontrastı yetersiz',
      'Metin ile arka plan arasındaki ışıklılık farkı çok az. Az gören kullanıcılar ya da güneş altında telefona bakan herkes bu metni okumakta zorlanır.',
    ],
    en: [
      'Text contrast is too low',
      'The difference in luminance between text and background is too small. People with low vision, or anyone reading in bright sunlight, will struggle to read it.',
    ],
    example: '<p style="color: #595959; background: #ffffff">Okunabilir metin</p>',
  },
  'link-in-text-block': {
    criteria: '1.4.1',
    groups: 'lowVision colorBlind',
    tr: [
      'Bağlantı yalnızca renkle ayırt ediliyor',
      'Paragraf içindeki bağlantı çevresindeki metinden sadece rengiyle ayrılıyor. Renkleri ayırt edemeyen biri bunun tıklanabilir olduğunu anlayamaz.',
    ],
    en: [
      'Link is distinguished by color alone',
      'The link inside this paragraph differs from the surrounding text only by color. Someone who cannot perceive that color will not know it is a link.',
    ],
    example: '<a href="/kosullar" style="text-decoration: underline">Kullanım koşulları</a>',
  },
});

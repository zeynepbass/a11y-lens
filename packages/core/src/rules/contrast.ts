import { defineRules } from './define';

export const contrastRules = defineRules('contrast', {
  'color-contrast': {
    criteria: '1.4.3',
    groups: 'lowVision colorBlind',
    text: [
      'Metin kontrastı yetersiz',
      'Metin ile arka plan arasındaki ışıklılık farkı çok az. Az gören kullanıcılar ya da güneş altında telefona bakan herkes bu metni okumakta zorlanır.',
    ],
    example: '<p style="color: #595959; background: #ffffff">Okunabilir metin</p>',
  },
  'link-in-text-block': {
    criteria: '1.4.1',
    groups: 'lowVision colorBlind',
    text: [
      'Bağlantı yalnızca renkle ayırt ediliyor',
      'Paragraf içindeki bağlantı çevresindeki metinden sadece rengiyle ayrılıyor. Renkleri ayırt edemeyen biri bunun tıklanabilir olduğunu anlayamaz.',
    ],
    example: '<a href="/kosullar" style="text-decoration: underline">Kullanım koşulları</a>',
  },
});

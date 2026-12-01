import { defineRules } from './define';

export const headingRules = defineRules('headings', {
  'heading-order': {
    criteria: '1.3.1',
    groups: 'blind cognitive',
    bestPractice: true,
    text: [
      'Başlık seviyesi atlanmış',
      'Başlıklar bir içindekiler listesi gibi çalışır. Seviye atlanınca ekran okuyucu kullanıcısı bir bölümü kaçırdığını düşünür.',
    ],
    example: '<h2>Ürünler</h2>\n<h3>Filtre kahve</h3>',
  },
  'empty-heading': {
    criteria: '2.4.6',
    groups: 'blind',
    bestPractice: true,
    text: ['Başlık boş', 'Ekran okuyucu bir başlık olduğunu söyler ama okunacak metin bulamaz.'],
    example: '<h2>Öne çıkan ürünler</h2>',
  },
  'page-has-heading-one': {
    criteria: '1.3.1',
    groups: 'blind cognitive',
    bestPractice: true,
    text: [
      'Sayfada birinci düzey başlık yok',
      'h1, sayfanın konusunu söyleyen ana başlıktır. Yokluğunda kullanıcı nerede olduğunu anlamakta zorlanır.',
    ],
    example: '<h1>Kuytu Kahve</h1>',
  },
  'empty-table-header': {
    criteria: '1.3.1',
    groups: 'blind',
    bestPractice: true,
    text: [
      'Tablo başlığı boş',
      'Boş th hücresi, altındaki verilerin ne anlama geldiğini açıklamaz.',
    ],
    example: '<th scope="col">Fiyat</th>',
  },
});

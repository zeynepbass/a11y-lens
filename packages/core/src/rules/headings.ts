import { defineRules } from './define';

export const headingRules = defineRules('headings', {
  'heading-order': {
    criteria: '1.3.1',
    groups: 'blind cognitive',
    bestPractice: true,
    tr: [
      'Başlık seviyesi atlanmış',
      'Başlıklar bir içindekiler listesi gibi çalışır. Seviye atlanınca ekran okuyucu kullanıcısı bir bölümü kaçırdığını düşünür.',
    ],
    en: [
      'Heading level is skipped',
      'Headings work like a table of contents. When a level is skipped, screen reader users assume they missed a section.',
    ],
    example: '<h2>Ürünler</h2>\n<h3>Filtre kahve</h3>',
  },
  'empty-heading': {
    criteria: '2.4.6',
    groups: 'blind',
    bestPractice: true,
    tr: ['Başlık boş', 'Ekran okuyucu bir başlık olduğunu söyler ama okunacak metin bulamaz.'],
    en: ['Heading is empty', 'A screen reader announces a heading but finds no text to read.'],
    example: '<h2>Öne çıkan ürünler</h2>',
  },
  'page-has-heading-one': {
    criteria: '1.3.1',
    groups: 'blind cognitive',
    bestPractice: true,
    tr: [
      'Sayfada birinci düzey başlık yok',
      'h1, sayfanın konusunu söyleyen ana başlıktır. Yokluğunda kullanıcı nerede olduğunu anlamakta zorlanır.',
    ],
    en: [
      'Page has no level-one heading',
      'The h1 states what the page is about. Without it users struggle to orient themselves.',
    ],
    example: '<h1>Kuytu Kahve</h1>',
  },
  'empty-table-header': {
    criteria: '1.3.1',
    groups: 'blind',
    bestPractice: true,
    tr: ['Tablo başlığı boş', 'Boş th hücresi, altındaki verilerin ne anlama geldiğini açıklamaz.'],
    en: ['Table header is empty', 'An empty th cell does not explain the data below it.'],
    example: '<th scope="col">Fiyat</th>',
  },
});

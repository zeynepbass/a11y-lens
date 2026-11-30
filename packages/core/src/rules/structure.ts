import { defineRules } from './define';

const structure = { criteria: '1.3.1', groups: 'blind' } as const;

export const structureRules = defineRules('structure', {
  list: {
    ...structure,
    tr: ['Listenin içinde li dışında öğe var', 'Ekran okuyucu liste uzunluğunu yanlış bildirir.'],
    en: [
      'List contains elements other than li',
      'Screen readers will announce the wrong list length.',
    ],
    example: '<ul><li>Espresso</li><li>Latte</li></ul>',
  },
  listitem: {
    ...structure,
    tr: ['Liste öğesi bir listenin içinde değil', 'li öğeleri ul ya da ol içinde olmalıdır.'],
    en: ['List item is not inside a list', 'li elements must be contained in ul or ol.'],
    example: '<ul><li>Espresso</li></ul>',
  },
  'definition-list': {
    ...structure,
    tr: ['Tanım listesi yanlış kurulmuş', 'dl yalnızca sıralı dt ve dd gruplarını içermelidir.'],
    en: ['Definition list is malformed', 'dl must only contain properly ordered dt and dd groups.'],
    example: '<dl><dt>Menşei</dt><dd>Etiyopya</dd></dl>',
  },
  dlitem: {
    ...structure,
    tr: ['dt ya da dd bir dl içinde değil', 'Tanım öğeleri dl ile sarılmalıdır.'],
    en: ['dt or dd is not inside a dl', 'Definition items must be wrapped in a dl.'],
    example: '<dl><dt>Menşei</dt><dd>Etiyopya</dd></dl>',
  },
  'scope-attr-valid': {
    ...structure,
    bestPractice: true,
    tr: [
      'scope niteliği yanlış kullanılmış',
      'scope yalnızca th hücrelerinde ve geçerli değerlerle kullanılabilir.',
    ],
    en: ['scope attribute is misused', 'scope may only appear on th cells with a valid value.'],
    example: '<th scope="row">Pazartesi</th>',
  },
  'table-duplicate-name': {
    ...structure,
    bestPractice: true,
    tr: ['Tablo özeti ve başlığı aynı', 'Ekran okuyucu aynı metni iki kez okur.'],
    en: ['Table summary and caption are identical', 'A screen reader reads the same text twice.'],
    example: '<table><caption>Çalışma saatleri</caption>…</table>',
  },
  'td-headers-attr': {
    ...structure,
    tr: [
      'headers niteliği yanlış hücreyi gösteriyor',
      'headers aynı tablodaki başlık hücrelerine işaret etmelidir.',
    ],
    en: [
      'headers attribute points to the wrong cell',
      'headers must refer to th cells in the same table.',
    ],
    example: '<th id="fiyat">Fiyat</th> … <td headers="fiyat">90 ₺</td>',
  },
  'th-has-data-cells': {
    ...structure,
    tr: [
      'Tablo başlığına bağlı veri yok',
      'Başlık hücresinin açıkladığı bir veri hücresi bulunmuyor.',
    ],
    en: ['Table header has no data cells', 'The header cell does not describe any data cell.'],
    example: '<tr><th scope="row">Latte</th><td>90 ₺</td></tr>',
  },
  'avoid-inline-spacing': {
    criteria: '1.4.12',
    groups: 'lowVision cognitive',
    tr: [
      'Metin aralığı değiştirilemiyor',
      'Satır içi !important aralıkları, okuma kolaylığı için kendi stilini kullananları engeller.',
    ],
    en: [
      'Text spacing cannot be adjusted',
      'Inline !important spacing blocks people who apply their own reading styles.',
    ],
    example: '<p style="line-height: 1.6">…</p>',
  },
  'meta-viewport': {
    criteria: '1.4.4',
    groups: 'lowVision',
    tr: [
      'Yakınlaştırma engellenmiş',
      'user-scalable=no ya da düşük maximum-scale, az gören kullanıcıların sayfayı büyütmesini engeller.',
    ],
    en: [
      'Zooming is disabled',
      'user-scalable=no or a low maximum-scale stops people with low vision from zooming.',
    ],
    example: '<meta name="viewport" content="width=device-width, initial-scale=1">',
  },
  'meta-viewport-large': {
    criteria: '1.4.4',
    groups: 'lowVision',
    bestPractice: true,
    tr: ['Yakınlaştırma sınırlandırılmış', 'Kullanıcılar sayfayı %500 büyütebilmelidir.'],
    en: ['Zooming is limited', 'Users should be able to zoom to 500%.'],
    example: '<meta name="viewport" content="width=device-width, initial-scale=1">',
  },
  'frame-tested': {
    ...structure,
    bestPractice: true,
    tr: [
      'Çerçeve içeriği test edilemedi',
      'Çerçeveye kural motoru yüklenemediği için içeriği denetlenemedi.',
    ],
    en: ['Frame could not be tested', 'The rule engine could not be loaded into this frame.'],
    example: '<iframe src="/form" title="İletişim formu"></iframe>',
  },
});

export const mediaRules = defineRules('media', {
  blink: {
    criteria: '2.2.2',
    groups: 'cognitive lowVision',
    tr: ['blink öğesi kullanılmış', 'Yanıp sönen içerik dikkat dağıtır ve durdurulamaz.'],
    en: ['blink element is used', 'Blinking content is distracting and cannot be stopped.'],
    example: '<strong>İndirim</strong>',
  },
  marquee: {
    criteria: '2.2.2',
    groups: 'cognitive motor',
    tr: ['Kayan yazı kullanılmış', 'Hareket eden metin okunması ve tıklanması zor bir içeriktir.'],
    en: ['marquee element is used', 'Moving text is hard to read and hard to click.'],
    example: '<p>Bugün kargo ücretsiz</p>',
  },
  'meta-refresh': {
    criteria: '2.2.1',
    groups: 'blind cognitive',
    tr: ['Sayfa kendiliğinden yenileniyor', 'Kullanıcı okumayı bitirmeden sayfa değişebilir.'],
    en: ['Page refreshes automatically', 'The page may change before the user finishes reading.'],
    example: '<a href="/yeni-adres">Yeni sayfaya git</a>',
  },
  'no-autoplay-audio': {
    criteria: '1.4.2',
    groups: 'blind cognitive',
    tr: ['Ses kendiliğinden çalıyor', 'Otomatik çalan ses ekran okuyucunun sesini bastırır.'],
    en: ['Audio plays automatically', 'Auto-playing audio drowns out the screen reader.'],
    example: '<audio src="yayin.mp3" controls></audio>',
  },
});

export const languageRules = defineRules('language', {
  'html-has-lang': {
    criteria: '3.1.1',
    groups: 'blind cognitive',
    tr: [
      'Sayfanın dili belirtilmemiş',
      'Ekran okuyucu hangi dilin telaffuz kurallarını kullanacağını bilemez.',
    ],
    en: [
      'Page language is not set',
      'A screen reader does not know which pronunciation rules to use.',
    ],
    example: '<html lang="tr">',
  },
  'html-lang-valid': {
    criteria: '3.1.1',
    groups: 'blind cognitive',
    tr: ['Sayfa dili geçersiz', 'lang değeri geçerli bir dil kodu değil.'],
    en: ['Page language is invalid', 'The lang value is not a valid language code.'],
    example: '<html lang="tr">',
  },
  'html-xml-lang-mismatch': {
    criteria: '3.1.1',
    groups: 'blind',
    tr: ['lang ve xml:lang uyuşmuyor', 'İki nitelik aynı dili göstermelidir.'],
    en: ['lang and xml:lang do not match', 'Both attributes must point to the same language.'],
    example: '<html lang="tr" xml:lang="tr">',
  },
  'valid-lang': {
    criteria: '3.1.2',
    groups: 'blind cognitive',
    tr: ['Bölüm dili geçersiz', 'lang niteliği geçerli bir dil kodu içermiyor.'],
    en: [
      'Language of part is invalid',
      'The lang attribute does not contain a valid language code.',
    ],
    example: '<span lang="en">coming soon</span>',
  },
});

import { defineRules } from './define';

const structure = { criteria: '1.3.1', groups: 'blind' } as const;

export const structureRules = defineRules('structure', {
  list: {
    ...structure,
    text: ['Listenin içinde li dışında öğe var', 'Ekran okuyucu liste uzunluğunu yanlış bildirir.'],
    example: '<ul><li>Espresso</li><li>Latte</li></ul>',
  },
  listitem: {
    ...structure,
    text: ['Liste öğesi bir listenin içinde değil', 'li öğeleri ul ya da ol içinde olmalıdır.'],
    example: '<ul><li>Espresso</li></ul>',
  },
  'definition-list': {
    ...structure,
    text: ['Tanım listesi yanlış kurulmuş', 'dl yalnızca sıralı dt ve dd gruplarını içermelidir.'],
    example: '<dl><dt>Menşei</dt><dd>Etiyopya</dd></dl>',
  },
  dlitem: {
    ...structure,
    text: ['dt ya da dd bir dl içinde değil', 'Tanım öğeleri dl ile sarılmalıdır.'],
    example: '<dl><dt>Menşei</dt><dd>Etiyopya</dd></dl>',
  },
  'scope-attr-valid': {
    ...structure,
    bestPractice: true,
    text: [
      'scope niteliği yanlış kullanılmış',
      'scope yalnızca th hücrelerinde ve geçerli değerlerle kullanılabilir.',
    ],
    example: '<th scope="row">Pazartesi</th>',
  },
  'table-duplicate-name': {
    ...structure,
    bestPractice: true,
    text: ['Tablo özeti ve başlığı aynı', 'Ekran okuyucu aynı metni iki kez okur.'],
    example: '<table><caption>Çalışma saatleri</caption>…</table>',
  },
  'td-headers-attr': {
    ...structure,
    text: [
      'headers niteliği yanlış hücreyi gösteriyor',
      'headers aynı tablodaki başlık hücrelerine işaret etmelidir.',
    ],
    example: '<th id="fiyat">Fiyat</th> … <td headers="fiyat">90 ₺</td>',
  },
  'th-has-data-cells': {
    ...structure,
    text: [
      'Tablo başlığına bağlı veri yok',
      'Başlık hücresinin açıkladığı bir veri hücresi bulunmuyor.',
    ],
    example: '<tr><th scope="row">Latte</th><td>90 ₺</td></tr>',
  },
  'avoid-inline-spacing': {
    criteria: '1.4.12',
    groups: 'lowVision cognitive',
    text: [
      'Metin aralığı değiştirilemiyor',
      'Satır içi !important aralıkları, okuma kolaylığı için kendi stilini kullananları engeller.',
    ],
    example: '<p style="line-height: 1.6">…</p>',
  },
  'meta-viewport': {
    criteria: '1.4.4',
    groups: 'lowVision',
    text: [
      'Yakınlaştırma engellenmiş',
      'user-scalable=no ya da düşük maximum-scale, az gören kullanıcıların sayfayı büyütmesini engeller.',
    ],
    example: '<meta name="viewport" content="width=device-width, initial-scale=1">',
  },
  'meta-viewport-large': {
    criteria: '1.4.4',
    groups: 'lowVision',
    bestPractice: true,
    text: ['Yakınlaştırma sınırlandırılmış', 'Kullanıcılar sayfayı %500 büyütebilmelidir.'],
    example: '<meta name="viewport" content="width=device-width, initial-scale=1">',
  },
  'frame-tested': {
    ...structure,
    bestPractice: true,
    text: [
      'Çerçeve içeriği test edilemedi',
      'Çerçeveye kural motoru yüklenemediği için içeriği denetlenemedi.',
    ],
    example: '<iframe src="/form" title="İletişim formu"></iframe>',
  },
});

export const mediaRules = defineRules('media', {
  blink: {
    criteria: '2.2.2',
    groups: 'cognitive lowVision',
    text: ['blink öğesi kullanılmış', 'Yanıp sönen içerik dikkat dağıtır ve durdurulamaz.'],
    example: '<strong>İndirim</strong>',
  },
  marquee: {
    criteria: '2.2.2',
    groups: 'cognitive motor',
    text: [
      'Kayan yazı kullanılmış',
      'Hareket eden metin okunması ve tıklanması zor bir içeriktir.',
    ],
    example: '<p>Bugün kargo ücretsiz</p>',
  },
  'meta-refresh': {
    criteria: '2.2.1',
    groups: 'blind cognitive',
    text: ['Sayfa kendiliğinden yenileniyor', 'Kullanıcı okumayı bitirmeden sayfa değişebilir.'],
    example: '<a href="/yeni-adres">Yeni sayfaya git</a>',
  },
  'no-autoplay-audio': {
    criteria: '1.4.2',
    groups: 'blind cognitive',
    text: ['Ses kendiliğinden çalıyor', 'Otomatik çalan ses ekran okuyucunun sesini bastırır.'],
    example: '<audio src="yayin.mp3" controls></audio>',
  },
});

export const languageRules = defineRules('language', {
  'html-has-lang': {
    criteria: '3.1.1',
    groups: 'blind cognitive',
    text: [
      'Sayfanın dili belirtilmemiş',
      'Ekran okuyucu hangi dilin telaffuz kurallarını kullanacağını bilemez.',
    ],
    example: '<html lang="tr">',
  },
  'html-lang-valid': {
    criteria: '3.1.1',
    groups: 'blind cognitive',
    text: ['Sayfa dili geçersiz', 'lang değeri geçerli bir dil kodu değil.'],
    example: '<html lang="tr">',
  },
  'html-xml-lang-mismatch': {
    criteria: '3.1.1',
    groups: 'blind',
    text: ['lang ve xml:lang uyuşmuyor', 'İki nitelik aynı dili göstermelidir.'],
    example: '<html lang="tr" xml:lang="tr">',
  },
  'valid-lang': {
    criteria: '3.1.2',
    groups: 'blind cognitive',
    text: ['Bölüm dili geçersiz', 'lang niteliği geçerli bir dil kodu içermiyor.'],
    example: '<span lang="en">coming soon</span>',
  },
});

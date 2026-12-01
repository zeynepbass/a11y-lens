import { defineRules } from './define';

const name = { criteria: '4.1.2', groups: 'blind voice' } as const;

export const nameRules = defineRules('names', {
  'button-name': {
    ...name,
    text: [
      'Düğmenin adı yok',
      'Ekran okuyucu yalnızca “düğme” der; ne işe yaradığı anlaşılmaz. Simge düğmelerine görünmez bir ad verin.',
    ],
    example: '<button type="button" aria-label="Menüyü aç">☰</button>',
  },
  'link-name': {
    criteria: '2.4.4 4.1.2',
    groups: 'blind voice',
    text: [
      'Bağlantının adı yok',
      'Bağlantının nereye gittiği anlaşılamıyor; ekran okuyucu adresi harf harf okuyabilir.',
    ],
    example: '<a href="/instagram" aria-label="Instagram sayfamız">…</a>',
  },
  'input-button-name': {
    ...name,
    text: ['Form düğmesinin adı yok', 'input düğmesine value ya da aria-label verilmemiş.'],
    example: '<input type="submit" value="Gönder">',
  },
  'summary-name': {
    ...name,
    text: ['summary öğesinin metni yok', 'Açılır bölümün ne içerdiği bildirilmiyor.'],
    example: '<summary>Kargo bilgileri</summary>',
  },
  'label-content-name-mismatch': {
    criteria: '2.5.3',
    groups: 'voice',
    text: [
      'Görünen metin erişilebilir adda yok',
      'Sesli komutla görünen metni söyleyen kullanıcı öğeyi çalıştıramaz.',
    ],
    example: '<button aria-label="Ara: site genelinde">Ara</button>',
  },
  'duplicate-id-aria': {
    ...name,
    text: [
      'Etiketlerde kullanılan id tekrarlanıyor',
      'Aynı id birden çok öğede olduğu için etiket yanlış öğeye bağlanabilir.',
    ],
    example: '<label for="ad">Ad</label>\n<input id="ad">',
  },
  'aria-allowed-attr': {
    ...name,
    text: [
      'Role uygun olmayan ARIA niteliği',
      'Bu nitelik öğenin rolünde desteklenmiyor ve yok sayılıyor.',
    ],
    example: '<div role="checkbox" aria-checked="false" tabindex="0">Kabul ediyorum</div>',
  },
  'aria-allowed-role': {
    ...name,
    bestPractice: true,
    text: ['Öğeye uygun olmayan rol verilmiş', 'Bu HTML öğesine bu rol verilemez; anlamı bozulur.'],
    example: '<button type="button">Aç</button>',
  },
  'aria-braille-equivalent': {
    ...name,
    text: [
      'Braille niteliğinin karşılığı yok',
      'aria-braillelabel kullanılan öğede normal bir erişilebilir ad da bulunmalıdır.',
    ],
    example: '<button aria-label="Dört yıldız" aria-braillelabel="****">★</button>',
  },
  'aria-command-name': {
    ...name,
    text: ['ARIA komutunun adı yok', 'button, link ya da menuitem rolündeki öğeye ad verilmemiş.'],
    example: '<div role="button" tabindex="0" aria-label="Kapat">×</div>',
  },
  'aria-conditional-attr': {
    ...name,
    text: ['ARIA niteliği bu koşulda kullanılamaz', 'Nitelik, öğenin kendi durumu ile çelişiyor.'],
    example: '<input type="checkbox" checked>',
  },
  'aria-deprecated-role': {
    ...name,
    text: ['Kullanımdan kalkmış rol', 'Bu rol artık desteklenmiyor.'],
    example: '<ul role="list">…</ul>',
  },
  'aria-dialog-name': {
    ...name,
    bestPractice: true,
    text: ['İletişim kutusunun adı yok', 'Açılan pencerenin konusu ekran okuyucuya bildirilmiyor.'],
    example: '<div role="dialog" aria-labelledby="baslik"><h2 id="baslik">Adres ekle</h2></div>',
  },
  'aria-hidden-body': {
    criteria: '1.3.1 4.1.2',
    groups: 'blind',
    text: [
      'Tüm sayfa ekran okuyucudan gizlenmiş',
      'body üzerindeki aria-hidden="true" sayfanın tamamını görünmez kılar.',
    ],
    example: '<body>…</body>',
  },
  'aria-hidden-focus': {
    criteria: '4.1.2',
    groups: 'blind keyboard',
    text: [
      'Gizlenmiş alanda odaklanabilir öğe var',
      'Klavye odağı ekran okuyucunun göremediği bir öğeye düşüyor.',
    ],
    example: '<div aria-hidden="true"><a href="/x" tabindex="-1">…</a></div>',
  },
  'aria-input-field-name': {
    ...name,
    text: [
      'ARIA girdi alanının adı yok',
      'combobox, textbox gibi rollerdeki alanlara ad verilmelidir.',
    ],
    example: '<div role="textbox" contenteditable aria-label="Mesaj"></div>',
  },
  'aria-prohibited-attr': {
    ...name,
    text: [
      'Yasaklanmış ARIA niteliği',
      'Bu öğede bu nitelik kullanılamaz; ekran okuyucu onu yok sayar.',
    ],
    example: '<span role="img" aria-label="Yeni">🆕</span>',
  },
  'aria-required-attr': {
    ...name,
    text: [
      'Zorunlu ARIA niteliği eksik',
      'Rolün durumu bildirilmediği için öğe kullanılamaz hale geliyor.',
    ],
    example: '<div role="checkbox" aria-checked="false" tabindex="0">Beni hatırla</div>',
  },
  'aria-required-children': {
    criteria: '1.3.1',
    groups: 'blind',
    text: [
      'Rolün gerektirdiği alt öğeler yok',
      'Örneğin role="list" içinde listitem bulunmalıdır.',
    ],
    example: '<div role="tablist"><button role="tab">Genel</button></div>',
  },
  'aria-required-parent': {
    criteria: '1.3.1',
    groups: 'blind',
    text: ['Rolün gerektirdiği üst öğe yok', 'Örneğin role="tab" bir tablist içinde olmalıdır.'],
    example: '<div role="tablist"><button role="tab">Genel</button></div>',
  },
  'aria-roles': {
    ...name,
    text: ['Geçersiz rol değeri', 'Yazım hatalı ya da var olmayan bir rol kullanılmış.'],
    example: '<div role="alert">Kaydedildi</div>',
  },
  'aria-tab-name': {
    ...name,
    text: ['Sekmenin adı yok', 'tab rolündeki öğeye ad verilmemiş.'],
    example: '<button role="tab" aria-selected="true">Yorumlar</button>',
  },
  'aria-text': {
    ...name,
    bestPractice: true,
    text: [
      'role="text" içinde odaklanabilir öğe var',
      'Bu rol alt öğeleri tek bir metne çevirir; içindeki bağlantı kaybolur.',
    ],
    example: '<p>Metin <a href="/devam">devamı</a></p>',
  },
  'aria-toggle-field-name': {
    ...name,
    text: [
      'Seçim denetiminin adı yok',
      'checkbox, radio, switch rollerindeki öğelere ad verilmelidir.',
    ],
    example: '<div role="switch" aria-checked="true" aria-label="Bildirimler" tabindex="0"></div>',
  },
  'aria-tooltip-name': {
    ...name,
    text: ['İpucu kutusunun adı yok', 'tooltip rolündeki öğe boş.'],
    example: '<div role="tooltip" id="ipucu">En az 8 karakter</div>',
  },
  'aria-treeitem-name': {
    ...name,
    bestPractice: true,
    text: ['Ağaç öğesinin adı yok', 'treeitem rolündeki öğeye ad verilmemiş.'],
    example: '<li role="treeitem">Belgeler</li>',
  },
  'aria-valid-attr-value': {
    ...name,
    text: [
      'ARIA niteliğinin değeri geçersiz',
      'Değer tanımlı seçeneklerden biri değil ya da var olmayan bir id gösteriyor.',
    ],
    example: '<button aria-expanded="false" aria-controls="menu">Menü</button>',
  },
  'aria-valid-attr': {
    ...name,
    text: ['Geçersiz ARIA niteliği', 'Nitelik adı yanlış yazılmış ya da böyle bir nitelik yok.'],
    example: '<button aria-label="Kapat">×</button>',
  },
  'presentation-role-conflict': {
    ...name,
    bestPractice: true,
    text: [
      'Sunum rolü çelişkili',
      'Süs olarak işaretlenen öğe odaklanabilir ya da ARIA niteliği taşıyor; rol yok sayılır.',
    ],
    example: '<img src="cizgi.svg" alt="">',
  },
});

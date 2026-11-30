import { defineRules } from './define';

const name = { criteria: '4.1.2', groups: 'blind voice' } as const;

export const nameRules = defineRules('names', {
  'button-name': {
    ...name,
    tr: [
      'Düğmenin adı yok',
      'Ekran okuyucu yalnızca “düğme” der; ne işe yaradığı anlaşılmaz. Simge düğmelerine görünmez bir ad verin.',
    ],
    en: [
      'Button has no name',
      'A screen reader only says “button”, without any hint of its purpose. Give icon buttons an accessible name.',
    ],
    example: '<button type="button" aria-label="Menüyü aç">☰</button>',
  },
  'link-name': {
    criteria: '2.4.4 4.1.2',
    groups: 'blind voice',
    tr: [
      'Bağlantının adı yok',
      'Bağlantının nereye gittiği anlaşılamıyor; ekran okuyucu adresi harf harf okuyabilir.',
    ],
    en: [
      'Link has no name',
      'Nothing says where the link goes; a screen reader may spell out the address.',
    ],
    example: '<a href="/instagram" aria-label="Instagram sayfamız">…</a>',
  },
  'input-button-name': {
    ...name,
    tr: ['Form düğmesinin adı yok', 'input düğmesine value ya da aria-label verilmemiş.'],
    en: ['Input button has no name', 'The input button has neither a value nor an aria-label.'],
    example: '<input type="submit" value="Gönder">',
  },
  'summary-name': {
    ...name,
    tr: ['summary öğesinin metni yok', 'Açılır bölümün ne içerdiği bildirilmiyor.'],
    en: ['Summary has no text', 'Nothing says what the disclosure contains.'],
    example: '<summary>Kargo bilgileri</summary>',
  },
  'label-content-name-mismatch': {
    criteria: '2.5.3',
    groups: 'voice',
    tr: [
      'Görünen metin erişilebilir adda yok',
      'Sesli komutla görünen metni söyleyen kullanıcı öğeyi çalıştıramaz.',
    ],
    en: [
      'Visible text is missing from the accessible name',
      'Speech input users who say the visible text cannot activate the control.',
    ],
    example: '<button aria-label="Ara: site genelinde">Ara</button>',
  },
  'duplicate-id-aria': {
    ...name,
    tr: [
      'Etiketlerde kullanılan id tekrarlanıyor',
      'Aynı id birden çok öğede olduğu için etiket yanlış öğeye bağlanabilir.',
    ],
    en: [
      'An id used by labels is duplicated',
      'Because the id appears on several elements, the label may attach to the wrong one.',
    ],
    example: '<label for="ad">Ad</label>\n<input id="ad">',
  },
  'aria-allowed-attr': {
    ...name,
    tr: [
      'Role uygun olmayan ARIA niteliği',
      'Bu nitelik öğenin rolünde desteklenmiyor ve yok sayılıyor.',
    ],
    en: [
      'ARIA attribute is not supported',
      'This attribute is not supported by the role of the element and will be ignored.',
    ],
    example: '<div role="checkbox" aria-checked="false" tabindex="0">Kabul ediyorum</div>',
  },
  'aria-allowed-role': {
    ...name,
    bestPractice: true,
    tr: ['Öğeye uygun olmayan rol verilmiş', 'Bu HTML öğesine bu rol verilemez; anlamı bozulur.'],
    en: [
      'Role is not appropriate for the element',
      'This role may not be used on this HTML element.',
    ],
    example: '<button type="button">Aç</button>',
  },
  'aria-braille-equivalent': {
    ...name,
    tr: [
      'Braille niteliğinin karşılığı yok',
      'aria-braillelabel kullanılan öğede normal bir erişilebilir ad da bulunmalıdır.',
    ],
    en: [
      'Braille attribute has no equivalent',
      'An element with aria-braillelabel must also have a regular accessible name.',
    ],
    example: '<button aria-label="Dört yıldız" aria-braillelabel="****">★</button>',
  },
  'aria-command-name': {
    ...name,
    tr: ['ARIA komutunun adı yok', 'button, link ya da menuitem rolündeki öğeye ad verilmemiş.'],
    en: [
      'ARIA command has no name',
      'An element with a button, link or menuitem role has no name.',
    ],
    example: '<div role="button" tabindex="0" aria-label="Kapat">×</div>',
  },
  'aria-conditional-attr': {
    ...name,
    tr: ['ARIA niteliği bu koşulda kullanılamaz', 'Nitelik, öğenin kendi durumu ile çelişiyor.'],
    en: [
      'ARIA attribute is not allowed in this state',
      'The attribute conflicts with the native state of the element.',
    ],
    example: '<input type="checkbox" checked>',
  },
  'aria-deprecated-role': {
    ...name,
    tr: ['Kullanımdan kalkmış rol', 'Bu rol artık desteklenmiyor.'],
    en: ['Deprecated role', 'This role is no longer supported.'],
    example: '<ul role="list">…</ul>',
  },
  'aria-dialog-name': {
    ...name,
    bestPractice: true,
    tr: ['İletişim kutusunun adı yok', 'Açılan pencerenin konusu ekran okuyucuya bildirilmiyor.'],
    en: ['Dialog has no name', 'A screen reader is not told what the dialog is about.'],
    example: '<div role="dialog" aria-labelledby="baslik"><h2 id="baslik">Adres ekle</h2></div>',
  },
  'aria-hidden-body': {
    criteria: '1.3.1 4.1.2',
    groups: 'blind',
    tr: [
      'Tüm sayfa ekran okuyucudan gizlenmiş',
      'body üzerindeki aria-hidden="true" sayfanın tamamını görünmez kılar.',
    ],
    en: [
      'The whole page is hidden from assistive technology',
      'aria-hidden="true" on body hides everything.',
    ],
    example: '<body>…</body>',
  },
  'aria-hidden-focus': {
    criteria: '4.1.2',
    groups: 'blind keyboard',
    tr: [
      'Gizlenmiş alanda odaklanabilir öğe var',
      'Klavye odağı ekran okuyucunun göremediği bir öğeye düşüyor.',
    ],
    en: [
      'Hidden area contains focusable elements',
      'Keyboard focus lands on an element that the screen reader cannot see.',
    ],
    example: '<div aria-hidden="true"><a href="/x" tabindex="-1">…</a></div>',
  },
  'aria-input-field-name': {
    ...name,
    tr: [
      'ARIA girdi alanının adı yok',
      'combobox, textbox gibi rollerdeki alanlara ad verilmelidir.',
    ],
    en: ['ARIA input has no name', 'Fields with roles such as combobox or textbox need a name.'],
    example: '<div role="textbox" contenteditable aria-label="Mesaj"></div>',
  },
  'aria-prohibited-attr': {
    ...name,
    tr: [
      'Yasaklanmış ARIA niteliği',
      'Bu öğede bu nitelik kullanılamaz; ekran okuyucu onu yok sayar.',
    ],
    en: [
      'ARIA attribute is prohibited',
      'This attribute must not be used here; screen readers ignore it.',
    ],
    example: '<span role="img" aria-label="Yeni">🆕</span>',
  },
  'aria-required-attr': {
    ...name,
    tr: [
      'Zorunlu ARIA niteliği eksik',
      'Rolün durumu bildirilmediği için öğe kullanılamaz hale geliyor.',
    ],
    en: [
      'Required ARIA attribute is missing',
      'The state of the role is not exposed, so the control cannot be understood.',
    ],
    example: '<div role="checkbox" aria-checked="false" tabindex="0">Beni hatırla</div>',
  },
  'aria-required-children': {
    criteria: '1.3.1',
    groups: 'blind',
    tr: ['Rolün gerektirdiği alt öğeler yok', 'Örneğin role="list" içinde listitem bulunmalıdır.'],
    en: [
      'Required child roles are missing',
      'For example, role="list" must contain listitem elements.',
    ],
    example: '<div role="tablist"><button role="tab">Genel</button></div>',
  },
  'aria-required-parent': {
    criteria: '1.3.1',
    groups: 'blind',
    tr: ['Rolün gerektirdiği üst öğe yok', 'Örneğin role="tab" bir tablist içinde olmalıdır.'],
    en: ['Required parent role is missing', 'For example, role="tab" must be inside a tablist.'],
    example: '<div role="tablist"><button role="tab">Genel</button></div>',
  },
  'aria-roles': {
    ...name,
    tr: ['Geçersiz rol değeri', 'Yazım hatalı ya da var olmayan bir rol kullanılmış.'],
    en: ['Invalid role value', 'The role is misspelled or does not exist.'],
    example: '<div role="alert">Kaydedildi</div>',
  },
  'aria-tab-name': {
    ...name,
    tr: ['Sekmenin adı yok', 'tab rolündeki öğeye ad verilmemiş.'],
    en: ['Tab has no name', 'An element with the tab role has no name.'],
    example: '<button role="tab" aria-selected="true">Yorumlar</button>',
  },
  'aria-text': {
    ...name,
    bestPractice: true,
    tr: [
      'role="text" içinde odaklanabilir öğe var',
      'Bu rol alt öğeleri tek bir metne çevirir; içindeki bağlantı kaybolur.',
    ],
    en: [
      'role="text" has focusable descendants',
      'This role flattens its children, so links inside are lost.',
    ],
    example: '<p>Metin <a href="/devam">devamı</a></p>',
  },
  'aria-toggle-field-name': {
    ...name,
    tr: [
      'Seçim denetiminin adı yok',
      'checkbox, radio, switch rollerindeki öğelere ad verilmelidir.',
    ],
    en: ['Toggle field has no name', 'Elements with checkbox, radio or switch roles need a name.'],
    example: '<div role="switch" aria-checked="true" aria-label="Bildirimler" tabindex="0"></div>',
  },
  'aria-tooltip-name': {
    ...name,
    tr: ['İpucu kutusunun adı yok', 'tooltip rolündeki öğe boş.'],
    en: ['Tooltip has no name', 'The element with the tooltip role is empty.'],
    example: '<div role="tooltip" id="ipucu">En az 8 karakter</div>',
  },
  'aria-treeitem-name': {
    ...name,
    bestPractice: true,
    tr: ['Ağaç öğesinin adı yok', 'treeitem rolündeki öğeye ad verilmemiş.'],
    en: ['Tree item has no name', 'An element with the treeitem role has no name.'],
    example: '<li role="treeitem">Belgeler</li>',
  },
  'aria-valid-attr-value': {
    ...name,
    tr: [
      'ARIA niteliğinin değeri geçersiz',
      'Değer tanımlı seçeneklerden biri değil ya da var olmayan bir id gösteriyor.',
    ],
    en: [
      'ARIA attribute value is invalid',
      'The value is not one of the allowed options or points to an id that does not exist.',
    ],
    example: '<button aria-expanded="false" aria-controls="menu">Menü</button>',
  },
  'aria-valid-attr': {
    ...name,
    tr: ['Geçersiz ARIA niteliği', 'Nitelik adı yanlış yazılmış ya da böyle bir nitelik yok.'],
    en: ['Invalid ARIA attribute', 'The attribute name is misspelled or does not exist.'],
    example: '<button aria-label="Kapat">×</button>',
  },
  'presentation-role-conflict': {
    ...name,
    bestPractice: true,
    tr: [
      'Sunum rolü çelişkili',
      'Süs olarak işaretlenen öğe odaklanabilir ya da ARIA niteliği taşıyor; rol yok sayılır.',
    ],
    en: [
      'Presentational role conflict',
      'The element is marked decorative but is focusable or has global ARIA attributes, so the role is ignored.',
    ],
    example: '<img src="cizgi.svg" alt="">',
  },
});

import { defineRules } from './define';

export const textAlternativeRules = defineRules('text-alternatives', {
  'image-alt': {
    criteria: '1.1.1',
    groups: 'blind cognitive',
    tr: [
      'Görselin alternatif metni yok',
      'Ekran okuyucu bu görseli anlatacak bir metin bulamıyor; kullanıcı dosya adını duyar ya da hiçbir şey duymaz. Süs görselleri için alt="" kullanın.',
    ],
    en: [
      'Image has no alternative text',
      'A screen reader finds no text for this image, so the user hears the file name or nothing at all. Use alt="" for purely decorative images.',
    ],
    example: '<img src="kahve.jpg" alt="Ahşap masada duran bir fincan filtre kahve">',
  },
  'lens-alt-filename': {
    criteria: '1.1.1',
    groups: 'blind',
    tr: [
      'Alternatif metin bir dosya adı',
      'Alt niteliğine dosya adı yazılmış. Ekran okuyucu bunu harf harf okur ve görselin ne anlattığı anlaşılmaz.',
    ],
    en: [
      'Alternative text is a file name',
      'The alt attribute contains a file name. A screen reader spells it out and the meaning of the image is lost.',
    ],
    example: '<img src="IMG_123.jpg" alt="Atölyede kahve kavuran barista">',
  },
  'lens-alt-placeholder': {
    criteria: '1.1.1',
    groups: 'blind',
    tr: [
      'Alternatif metin anlamsız',
      '“image”, “resim” gibi genel bir kelime görselin içeriği hakkında hiçbir bilgi vermez.',
    ],
    en: [
      'Alternative text is meaningless',
      'A generic word such as “image” or “photo” says nothing about what the picture shows.',
    ],
    example: '<img src="urun.jpg" alt="Seramik el yapımı kupa, mavi sır">',
  },
  'lens-alt-redundant': {
    criteria: '1.1.1',
    groups: 'blind',
    bestPractice: true,
    tr: [
      'Alternatif metin gereksiz sözcükle başlıyor',
      'Ekran okuyucu zaten “görsel” der. “… resmi”, “image of …” gibi ifadeler aynı bilgiyi iki kez okutur.',
    ],
    en: [
      'Alternative text contains a redundant phrase',
      'Screen readers already announce “image”. Phrases such as “picture of” make users hear it twice.',
    ],
    example: '<img src="sahil.jpg" alt="Gün batımında boş bir sahil">',
  },
  'image-redundant-alt': {
    criteria: '1.1.1',
    groups: 'blind',
    bestPractice: true,
    tr: [
      'Alternatif metin yanındaki metni tekrarlıyor',
      'Görselin alt metni bitişikteki yazıyla aynı. Ekran okuyucu aynı cümleyi iki kez okur.',
    ],
    en: [
      'Alternative text repeats adjacent text',
      'The alt text is identical to the text next to it, so a screen reader announces the same phrase twice.',
    ],
    example: '<a href="/sepet"><img src="sepet.svg" alt=""> Sepetim</a>',
  },
  'area-alt': {
    criteria: '2.4.4 4.1.2',
    groups: 'blind',
    tr: [
      'Görsel haritası bölgesinin alternatif metni yok',
      'Tıklanabilir harita bölgesinin nereye götürdüğü ekran okuyucuya bildirilmiyor.',
    ],
    en: [
      'Image map area has no alternative text',
      'The clickable area of the image map does not tell assistive technology where it leads.',
    ],
    example: '<area shape="rect" coords="0,0,80,80" href="/izmir" alt="İzmir şubesi">',
  },
  'input-image-alt': {
    criteria: '1.1.1 4.1.2',
    groups: 'blind voice',
    tr: [
      'Görsel düğmenin alternatif metni yok',
      'Görsel olarak çizilmiş gönder düğmesinin ne yaptığı anlaşılamıyor.',
    ],
    en: [
      'Image button has no alternative text',
      'Nothing explains what this image submit button does.',
    ],
    example: '<input type="image" src="ara.svg" alt="Ara">',
  },
  'object-alt': {
    criteria: '1.1.1',
    groups: 'blind',
    tr: [
      'Gömülü nesnenin alternatif metni yok',
      'object öğesinin içeriği yüklenemezse ya da okunamazsa yerine geçecek metin yok.',
    ],
    en: [
      'Embedded object has no alternative text',
      'There is no text to stand in for this object when it cannot be rendered or perceived.',
    ],
    example: '<object data="grafik.svg" aria-label="2026 satış grafiği"></object>',
  },
  'role-img-alt': {
    criteria: '1.1.1',
    groups: 'blind',
    tr: [
      'role="img" öğesinin adı yok',
      'Görsel olarak işaretlenmiş bu öğeye erişilebilir bir ad verilmemiş.',
    ],
    en: [
      'Element with role="img" has no name',
      'This element is exposed as an image but has no accessible name.',
    ],
    example: '<div role="img" aria-label="Beş yıldız üzerinden dört yıldız"></div>',
  },
  'svg-img-alt': {
    criteria: '1.1.1',
    groups: 'blind',
    tr: [
      'SVG görselin adı yok',
      'Görsel rolü verilmiş SVG için bir başlık ya da etiket tanımlanmamış.',
    ],
    en: ['SVG image has no name', 'The SVG has an image role but no title or label.'],
    example: '<svg role="img" aria-label="Teslimat süresi grafiği">…</svg>',
  },
  'server-side-image-map': {
    criteria: '2.1.1',
    groups: 'blind keyboard',
    tr: [
      'Sunucu taraflı görsel haritası kullanılmış',
      'ismap ile çalışan haritalar yalnızca fareyle kullanılabilir.',
    ],
    en: [
      'Server-side image map is used',
      'Image maps that rely on ismap can only be operated with a mouse.',
    ],
    example: '<img src="harita.png" usemap="#subeler" alt="Şube haritası">',
  },
  'aria-meter-name': {
    criteria: '1.1.1',
    groups: 'blind',
    tr: ['Ölçüm göstergesinin adı yok', 'meter rolündeki öğenin neyi ölçtüğü bildirilmiyor.'],
    en: ['Meter has no name', 'An element with the meter role does not say what it measures.'],
    example: '<div role="meter" aria-label="Disk doluluğu" aria-valuenow="60"></div>',
  },
  'aria-progressbar-name': {
    criteria: '1.1.1',
    groups: 'blind',
    tr: [
      'İlerleme çubuğunun adı yok',
      'progressbar rolündeki öğenin hangi işlemin ilerlemesini gösterdiği bilinmiyor.',
    ],
    en: [
      'Progress bar has no name',
      'An element with the progressbar role does not say which task it tracks.',
    ],
    example: '<div role="progressbar" aria-label="Dosya yükleniyor" aria-valuenow="40"></div>',
  },
  'document-title': {
    criteria: '2.4.2',
    groups: 'blind cognitive',
    tr: [
      'Sayfanın başlığı yok',
      'Tarayıcı sekmesinde ve ekran okuyucuda sayfayı tanımlayan bir title bulunmuyor.',
    ],
    en: [
      'Page has no title',
      'There is no title element to identify the page in browser tabs or to a screen reader.',
    ],
    example: '<title>Sepetim – Kuytu Kahve</title>',
  },
  'frame-title': {
    criteria: '4.1.2',
    groups: 'blind',
    tr: ['Çerçevenin adı yok', 'iframe içeriğinin ne olduğu ekran okuyucuya bildirilmiyor.'],
    en: ['Frame has no name', 'The iframe does not tell assistive technology what it contains.'],
    example: '<iframe src="/harita" title="Mağaza konumu haritası"></iframe>',
  },
  'frame-title-unique': {
    criteria: '4.1.2',
    groups: 'blind',
    tr: [
      'Çerçeve adları birbirinin aynı',
      'Farklı içerikteki çerçeveler aynı adı taşıdığı için birbirinden ayırt edilemiyor.',
    ],
    en: [
      'Frame names are not unique',
      'Frames with different content share the same name and cannot be told apart.',
    ],
    example: '<iframe src="/harita" title="Konum haritası"></iframe>',
  },
  'video-caption': {
    criteria: '1.2.2',
    groups: 'deaf cognitive',
    tr: [
      'Videonun altyazısı yok',
      'Sesi duyamayan kullanıcılar videodaki konuşmaları takip edemez.',
    ],
    en: [
      'Video has no captions',
      'People who cannot hear the audio have no way to follow what is said.',
    ],
    example:
      '<video src="tanitim.mp4" controls><track kind="captions" src="tr.vtt" srclang="tr"></video>',
  },
});

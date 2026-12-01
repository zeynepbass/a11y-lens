import { defineRules } from './define';

export const textAlternativeRules = defineRules('text-alternatives', {
  'image-alt': {
    criteria: '1.1.1',
    groups: 'blind cognitive',
    text: [
      'Görselin alternatif metni yok',
      'Ekran okuyucu bu görseli anlatacak bir metin bulamıyor; kullanıcı dosya adını duyar ya da hiçbir şey duymaz. Süs görselleri için alt="" kullanın.',
    ],
    example: '<img src="kahve.jpg" alt="Ahşap masada duran bir fincan filtre kahve">',
  },
  'lens-alt-filename': {
    criteria: '1.1.1',
    groups: 'blind',
    text: [
      'Alternatif metin bir dosya adı',
      'Alt niteliğine dosya adı yazılmış. Ekran okuyucu bunu harf harf okur ve görselin ne anlattığı anlaşılmaz.',
    ],
    example: '<img src="IMG_123.jpg" alt="Atölyede kahve kavuran barista">',
  },
  'lens-alt-placeholder': {
    criteria: '1.1.1',
    groups: 'blind',
    text: [
      'Alternatif metin anlamsız',
      '“image”, “resim” gibi genel bir kelime görselin içeriği hakkında hiçbir bilgi vermez.',
    ],
    example: '<img src="urun.jpg" alt="Seramik el yapımı kupa, mavi sır">',
  },
  'lens-alt-redundant': {
    criteria: '1.1.1',
    groups: 'blind',
    bestPractice: true,
    text: [
      'Alternatif metin gereksiz sözcükle başlıyor',
      'Ekran okuyucu zaten “görsel” der. “… resmi”, “image of …” gibi ifadeler aynı bilgiyi iki kez okutur.',
    ],
    example: '<img src="sahil.jpg" alt="Gün batımında boş bir sahil">',
  },
  'image-redundant-alt': {
    criteria: '1.1.1',
    groups: 'blind',
    bestPractice: true,
    text: [
      'Alternatif metin yanındaki metni tekrarlıyor',
      'Görselin alt metni bitişikteki yazıyla aynı. Ekran okuyucu aynı cümleyi iki kez okur.',
    ],
    example: '<a href="/sepet"><img src="sepet.svg" alt=""> Sepetim</a>',
  },
  'area-alt': {
    criteria: '2.4.4 4.1.2',
    groups: 'blind',
    text: [
      'Görsel haritası bölgesinin alternatif metni yok',
      'Tıklanabilir harita bölgesinin nereye götürdüğü ekran okuyucuya bildirilmiyor.',
    ],
    example: '<area shape="rect" coords="0,0,80,80" href="/izmir" alt="İzmir şubesi">',
  },
  'input-image-alt': {
    criteria: '1.1.1 4.1.2',
    groups: 'blind voice',
    text: [
      'Görsel düğmenin alternatif metni yok',
      'Görsel olarak çizilmiş gönder düğmesinin ne yaptığı anlaşılamıyor.',
    ],
    example: '<input type="image" src="ara.svg" alt="Ara">',
  },
  'object-alt': {
    criteria: '1.1.1',
    groups: 'blind',
    text: [
      'Gömülü nesnenin alternatif metni yok',
      'object öğesinin içeriği yüklenemezse ya da okunamazsa yerine geçecek metin yok.',
    ],
    example: '<object data="grafik.svg" aria-label="2026 satış grafiği"></object>',
  },
  'role-img-alt': {
    criteria: '1.1.1',
    groups: 'blind',
    text: [
      'role="img" öğesinin adı yok',
      'Görsel olarak işaretlenmiş bu öğeye erişilebilir bir ad verilmemiş.',
    ],
    example: '<div role="img" aria-label="Beş yıldız üzerinden dört yıldız"></div>',
  },
  'svg-img-alt': {
    criteria: '1.1.1',
    groups: 'blind',
    text: [
      'SVG görselin adı yok',
      'Görsel rolü verilmiş SVG için bir başlık ya da etiket tanımlanmamış.',
    ],
    example: '<svg role="img" aria-label="Teslimat süresi grafiği">…</svg>',
  },
  'server-side-image-map': {
    criteria: '2.1.1',
    groups: 'blind keyboard',
    text: [
      'Sunucu taraflı görsel haritası kullanılmış',
      'ismap ile çalışan haritalar yalnızca fareyle kullanılabilir.',
    ],
    example: '<img src="harita.png" usemap="#subeler" alt="Şube haritası">',
  },
  'aria-meter-name': {
    criteria: '1.1.1',
    groups: 'blind',
    text: ['Ölçüm göstergesinin adı yok', 'meter rolündeki öğenin neyi ölçtüğü bildirilmiyor.'],
    example: '<div role="meter" aria-label="Disk doluluğu" aria-valuenow="60"></div>',
  },
  'aria-progressbar-name': {
    criteria: '1.1.1',
    groups: 'blind',
    text: [
      'İlerleme çubuğunun adı yok',
      'progressbar rolündeki öğenin hangi işlemin ilerlemesini gösterdiği bilinmiyor.',
    ],
    example: '<div role="progressbar" aria-label="Dosya yükleniyor" aria-valuenow="40"></div>',
  },
  'document-title': {
    criteria: '2.4.2',
    groups: 'blind cognitive',
    text: [
      'Sayfanın başlığı yok',
      'Tarayıcı sekmesinde ve ekran okuyucuda sayfayı tanımlayan bir title bulunmuyor.',
    ],
    example: '<title>Sepetim – Kuytu Kahve</title>',
  },
  'frame-title': {
    criteria: '4.1.2',
    groups: 'blind',
    text: ['Çerçevenin adı yok', 'iframe içeriğinin ne olduğu ekran okuyucuya bildirilmiyor.'],
    example: '<iframe src="/harita" title="Mağaza konumu haritası"></iframe>',
  },
  'frame-title-unique': {
    criteria: '4.1.2',
    groups: 'blind',
    text: [
      'Çerçeve adları birbirinin aynı',
      'Farklı içerikteki çerçeveler aynı adı taşıdığı için birbirinden ayırt edilemiyor.',
    ],
    example: '<iframe src="/harita" title="Konum haritası"></iframe>',
  },
  'video-caption': {
    criteria: '1.2.2',
    groups: 'deaf cognitive',
    text: [
      'Videonun altyazısı yok',
      'Sesi duyamayan kullanıcılar videodaki konuşmaları takip edemez.',
    ],
    example:
      '<video src="tanitim.mp4" controls><track kind="captions" src="tr.vtt" srclang="tr"></video>',
  },
});

# Alternatif metin

## Görselin alternatif metni yok

- **Kural:** `image-alt`
- **WCAG:** [1.1.1 Metin Dışı İçerik (A)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Bilişsel ve öğrenme güçlüğü olanlar

Ekran okuyucu bu görseli anlatacak bir metin bulamıyor; kullanıcı dosya adını duyar ya da hiçbir şey duymaz. Süs görselleri için alt="" kullanın.

```html
<img src="kahve.jpg" alt="Ahşap masada duran bir fincan filtre kahve" />
```

## Alternatif metin bir dosya adı

- **Kural:** `lens-alt-filename`
- **WCAG:** [1.1.1 Metin Dışı İçerik (A)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

Alt niteliğine dosya adı yazılmış. Ekran okuyucu bunu harf harf okur ve görselin ne anlattığı anlaşılmaz.

```html
<img src="IMG_123.jpg" alt="Atölyede kahve kavuran barista" />
```

## Alternatif metin anlamsız

- **Kural:** `lens-alt-placeholder`
- **WCAG:** [1.1.1 Metin Dışı İçerik (A)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

“image”, “resim” gibi genel bir kelime görselin içeriği hakkında hiçbir bilgi vermez.

```html
<img src="urun.jpg" alt="Seramik el yapımı kupa, mavi sır" />
```

## Alternatif metin gereksiz sözcükle başlıyor

- **Kural:** `lens-alt-redundant`
- **WCAG:** [1.1.1 Metin Dışı İçerik (A)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Ekran okuyucu zaten “görsel” der. “… resmi”, “image of …” gibi ifadeler aynı bilgiyi iki kez okutur.

```html
<img src="sahil.jpg" alt="Gün batımında boş bir sahil" />
```

## Alternatif metin yanındaki metni tekrarlıyor

- **Kural:** `image-redundant-alt`
- **WCAG:** [1.1.1 Metin Dışı İçerik (A)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Görselin alt metni bitişikteki yazıyla aynı. Ekran okuyucu aynı cümleyi iki kez okur.

```html
<a href="/sepet"><img src="sepet.svg" alt="" /> Sepetim</a>
```

## Görsel haritası bölgesinin alternatif metni yok

- **Kural:** `area-alt`
- **WCAG:** [2.4.4 Bağlantı Amacı (Bağlam İçinde) (A)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html), [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

Tıklanabilir harita bölgesinin nereye götürdüğü ekran okuyucuya bildirilmiyor.

```html
<area shape="rect" coords="0,0,80,80" href="/izmir" alt="İzmir şubesi" />
```

## Görsel düğmenin alternatif metni yok

- **Kural:** `input-image-alt`
- **WCAG:** [1.1.1 Metin Dışı İçerik (A)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html), [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Görsel olarak çizilmiş gönder düğmesinin ne yaptığı anlaşılamıyor.

```html
<input type="image" src="ara.svg" alt="Ara" />
```

## Gömülü nesnenin alternatif metni yok

- **Kural:** `object-alt`
- **WCAG:** [1.1.1 Metin Dışı İçerik (A)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

object öğesinin içeriği yüklenemezse ya da okunamazsa yerine geçecek metin yok.

```html
<object data="grafik.svg" aria-label="2026 satış grafiği"></object>
```

## role="img" öğesinin adı yok

- **Kural:** `role-img-alt`
- **WCAG:** [1.1.1 Metin Dışı İçerik (A)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

Görsel olarak işaretlenmiş bu öğeye erişilebilir bir ad verilmemiş.

```html
<div role="img" aria-label="Beş yıldız üzerinden dört yıldız"></div>
```

## SVG görselin adı yok

- **Kural:** `svg-img-alt`
- **WCAG:** [1.1.1 Metin Dışı İçerik (A)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

Görsel rolü verilmiş SVG için bir başlık ya da etiket tanımlanmamış.

```html
<svg role="img" aria-label="Teslimat süresi grafiği">…</svg>
```

## Sunucu taraflı görsel haritası kullanılmış

- **Kural:** `server-side-image-map`
- **WCAG:** [2.1.1 Klavye (A)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Yalnızca klavye kullananlar

ismap ile çalışan haritalar yalnızca fareyle kullanılabilir.

```html
<img src="harita.png" usemap="#subeler" alt="Şube haritası" />
```

## Ölçüm göstergesinin adı yok

- **Kural:** `aria-meter-name`
- **WCAG:** [1.1.1 Metin Dışı İçerik (A)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

meter rolündeki öğenin neyi ölçtüğü bildirilmiyor.

```html
<div role="meter" aria-label="Disk doluluğu" aria-valuenow="60"></div>
```

## İlerleme çubuğunun adı yok

- **Kural:** `aria-progressbar-name`
- **WCAG:** [1.1.1 Metin Dışı İçerik (A)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

progressbar rolündeki öğenin hangi işlemin ilerlemesini gösterdiği bilinmiyor.

```html
<div role="progressbar" aria-label="Dosya yükleniyor" aria-valuenow="40"></div>
```

## Sayfanın başlığı yok

- **Kural:** `document-title`
- **WCAG:** [2.4.2 Sayfa Başlığı (A)](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Bilişsel ve öğrenme güçlüğü olanlar

Tarayıcı sekmesinde ve ekran okuyucuda sayfayı tanımlayan bir title bulunmuyor.

```html
<title>Sepetim – Kuytu Kahve</title>
```

## Çerçevenin adı yok

- **Kural:** `frame-title`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

iframe içeriğinin ne olduğu ekran okuyucuya bildirilmiyor.

```html
<iframe src="/harita" title="Mağaza konumu haritası"></iframe>
```

## Çerçeve adları birbirinin aynı

- **Kural:** `frame-title-unique`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

Farklı içerikteki çerçeveler aynı adı taşıdığı için birbirinden ayırt edilemiyor.

```html
<iframe src="/harita" title="Konum haritası"></iframe>
```

## Videonun altyazısı yok

- **Kural:** `video-caption`
- **WCAG:** [1.2.2 Altyazılar (Önceden Kaydedilmiş) (A)](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Sağır ve işitme engelli kullanıcılar, Bilişsel ve öğrenme güçlüğü olanlar

Sesi duyamayan kullanıcılar videodaki konuşmaları takip edemez.

```html
<video src="tanitim.mp4" controls><track kind="captions" src="tr.vtt" srclang="tr" /></video>
```

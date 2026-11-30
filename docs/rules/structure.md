# Yapı ve anlam

## Listenin içinde li dışında öğe var

- **Kural:** `list`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

Ekran okuyucu liste uzunluğunu yanlış bildirir.

```html
<ul>
  <li>Espresso</li>
  <li>Latte</li>
</ul>
```

## Liste öğesi bir listenin içinde değil

- **Kural:** `listitem`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

li öğeleri ul ya da ol içinde olmalıdır.

```html
<ul>
  <li>Espresso</li>
</ul>
```

## Tanım listesi yanlış kurulmuş

- **Kural:** `definition-list`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

dl yalnızca sıralı dt ve dd gruplarını içermelidir.

```html
<dl>
  <dt>Menşei</dt>
  <dd>Etiyopya</dd>
</dl>
```

## dt ya da dd bir dl içinde değil

- **Kural:** `dlitem`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

Tanım öğeleri dl ile sarılmalıdır.

```html
<dl>
  <dt>Menşei</dt>
  <dd>Etiyopya</dd>
</dl>
```

## scope niteliği yanlış kullanılmış

- **Kural:** `scope-attr-valid`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

scope yalnızca th hücrelerinde ve geçerli değerlerle kullanılabilir.

```html
<th scope="row">Pazartesi</th>
```

## Tablo özeti ve başlığı aynı

- **Kural:** `table-duplicate-name`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Ekran okuyucu aynı metni iki kez okur.

```html
<table>
  <caption>
    Çalışma saatleri
  </caption>
  …
</table>
```

## headers niteliği yanlış hücreyi gösteriyor

- **Kural:** `td-headers-attr`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

headers aynı tablodaki başlık hücrelerine işaret etmelidir.

```html
<th id="fiyat">Fiyat</th>
…
<td headers="fiyat">90 ₺</td>
```

## Tablo başlığına bağlı veri yok

- **Kural:** `th-has-data-cells`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

Başlık hücresinin açıkladığı bir veri hücresi bulunmuyor.

```html
<tr>
  <th scope="row">Latte</th>
  <td>90 ₺</td>
</tr>
```

## Metin aralığı değiştirilemiyor

- **Kural:** `avoid-inline-spacing`
- **WCAG:** [1.4.12 Metin Aralığı (AA)](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Az gören kullanıcılar, Bilişsel ve öğrenme güçlüğü olanlar

Satır içi !important aralıkları, okuma kolaylığı için kendi stilini kullananları engeller.

```html
<p style="line-height: 1.6">…</p>
```

## Yakınlaştırma engellenmiş

- **Kural:** `meta-viewport`
- **WCAG:** [1.4.4 Metni Yeniden Boyutlandırma (AA)](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Az gören kullanıcılar

user-scalable=no ya da düşük maximum-scale, az gören kullanıcıların sayfayı büyütmesini engeller.

```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

## Yakınlaştırma sınırlandırılmış

- **Kural:** `meta-viewport-large`
- **WCAG:** [1.4.4 Metni Yeniden Boyutlandırma (AA)](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Az gören kullanıcılar

Kullanıcılar sayfayı %500 büyütebilmelidir.

```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

## Çerçeve içeriği test edilemedi

- **Kural:** `frame-tested`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Çerçeveye kural motoru yüklenemediği için içeriği denetlenemedi.

```html
<iframe src="/form" title="İletişim formu"></iframe>
```

# Ad, rol ve değer

## Düğmenin adı yok

- **Kural:** `button-name`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Ekran okuyucu yalnızca “düğme” der; ne işe yaradığı anlaşılmaz. Simge düğmelerine görünmez bir ad verin.

```html
<button type="button" aria-label="Menüyü aç">☰</button>
```

## Bağlantının adı yok

- **Kural:** `link-name`
- **WCAG:** [2.4.4 Bağlantı Amacı (Bağlam İçinde) (A)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html), [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Bağlantının nereye gittiği anlaşılamıyor; ekran okuyucu adresi harf harf okuyabilir.

```html
<a href="/instagram" aria-label="Instagram sayfamız">…</a>
```

## Form düğmesinin adı yok

- **Kural:** `input-button-name`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

input düğmesine value ya da aria-label verilmemiş.

```html
<input type="submit" value="Gönder" />
```

## summary öğesinin metni yok

- **Kural:** `summary-name`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Açılır bölümün ne içerdiği bildirilmiyor.

```html
<summary>Kargo bilgileri</summary>
```

## Görünen metin erişilebilir adda yok

- **Kural:** `label-content-name-mismatch`
- **WCAG:** [2.5.3 Ad İçinde Etiket (A)](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Sesli komut kullananlar

Sesli komutla görünen metni söyleyen kullanıcı öğeyi çalıştıramaz.

```html
<button aria-label="Ara: site genelinde">Ara</button>
```

## Etiketlerde kullanılan id tekrarlanıyor

- **Kural:** `duplicate-id-aria`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Aynı id birden çok öğede olduğu için etiket yanlış öğeye bağlanabilir.

```html
<label for="ad">Ad</label> <input id="ad" />
```

## Role uygun olmayan ARIA niteliği

- **Kural:** `aria-allowed-attr`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Bu nitelik öğenin rolünde desteklenmiyor ve yok sayılıyor.

```html
<div role="checkbox" aria-checked="false" tabindex="0">Kabul ediyorum</div>
```

## Öğeye uygun olmayan rol verilmiş

- **Kural:** `aria-allowed-role`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Bu HTML öğesine bu rol verilemez; anlamı bozulur.

```html
<button type="button">Aç</button>
```

## Braille niteliğinin karşılığı yok

- **Kural:** `aria-braille-equivalent`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

aria-braillelabel kullanılan öğede normal bir erişilebilir ad da bulunmalıdır.

```html
<button aria-label="Dört yıldız" aria-braillelabel="****">★</button>
```

## ARIA komutunun adı yok

- **Kural:** `aria-command-name`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

button, link ya da menuitem rolündeki öğeye ad verilmemiş.

```html
<div role="button" tabindex="0" aria-label="Kapat">×</div>
```

## ARIA niteliği bu koşulda kullanılamaz

- **Kural:** `aria-conditional-attr`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Nitelik, öğenin kendi durumu ile çelişiyor.

```html
<input type="checkbox" checked />
```

## Kullanımdan kalkmış rol

- **Kural:** `aria-deprecated-role`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Bu rol artık desteklenmiyor.

```html
<ul role="list">
  …
</ul>
```

## İletişim kutusunun adı yok

- **Kural:** `aria-dialog-name`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Açılan pencerenin konusu ekran okuyucuya bildirilmiyor.

```html
<div role="dialog" aria-labelledby="baslik"><h2 id="baslik">Adres ekle</h2></div>
```

## Tüm sayfa ekran okuyucudan gizlenmiş

- **Kural:** `aria-hidden-body`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html), [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

body üzerindeki aria-hidden="true" sayfanın tamamını görünmez kılar.

```html
<body>
  …
</body>
```

## Gizlenmiş alanda odaklanabilir öğe var

- **Kural:** `aria-hidden-focus`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Yalnızca klavye kullananlar

Klavye odağı ekran okuyucunun göremediği bir öğeye düşüyor.

```html
<div aria-hidden="true"><a href="/x" tabindex="-1">…</a></div>
```

## ARIA girdi alanının adı yok

- **Kural:** `aria-input-field-name`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

combobox, textbox gibi rollerdeki alanlara ad verilmelidir.

```html
<div role="textbox" contenteditable aria-label="Mesaj"></div>
```

## Yasaklanmış ARIA niteliği

- **Kural:** `aria-prohibited-attr`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Bu öğede bu nitelik kullanılamaz; ekran okuyucu onu yok sayar.

```html
<span role="img" aria-label="Yeni">🆕</span>
```

## Zorunlu ARIA niteliği eksik

- **Kural:** `aria-required-attr`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Rolün durumu bildirilmediği için öğe kullanılamaz hale geliyor.

```html
<div role="checkbox" aria-checked="false" tabindex="0">Beni hatırla</div>
```

## Rolün gerektirdiği alt öğeler yok

- **Kural:** `aria-required-children`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

Örneğin role="list" içinde listitem bulunmalıdır.

```html
<div role="tablist"><button role="tab">Genel</button></div>
```

## Rolün gerektirdiği üst öğe yok

- **Kural:** `aria-required-parent`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

Örneğin role="tab" bir tablist içinde olmalıdır.

```html
<div role="tablist"><button role="tab">Genel</button></div>
```

## Geçersiz rol değeri

- **Kural:** `aria-roles`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Yazım hatalı ya da var olmayan bir rol kullanılmış.

```html
<div role="alert">Kaydedildi</div>
```

## Sekmenin adı yok

- **Kural:** `aria-tab-name`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

tab rolündeki öğeye ad verilmemiş.

```html
<button role="tab" aria-selected="true">Yorumlar</button>
```

## role="text" içinde odaklanabilir öğe var

- **Kural:** `aria-text`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Bu rol alt öğeleri tek bir metne çevirir; içindeki bağlantı kaybolur.

```html
<p>Metin <a href="/devam">devamı</a></p>
```

## Seçim denetiminin adı yok

- **Kural:** `aria-toggle-field-name`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

checkbox, radio, switch rollerindeki öğelere ad verilmelidir.

```html
<div role="switch" aria-checked="true" aria-label="Bildirimler" tabindex="0"></div>
```

## İpucu kutusunun adı yok

- **Kural:** `aria-tooltip-name`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

tooltip rolündeki öğe boş.

```html
<div role="tooltip" id="ipucu">En az 8 karakter</div>
```

## Ağaç öğesinin adı yok

- **Kural:** `aria-treeitem-name`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

treeitem rolündeki öğeye ad verilmemiş.

```html
<li role="treeitem">Belgeler</li>
```

## ARIA niteliğinin değeri geçersiz

- **Kural:** `aria-valid-attr-value`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Değer tanımlı seçeneklerden biri değil ya da var olmayan bir id gösteriyor.

```html
<button aria-expanded="false" aria-controls="menu">Menü</button>
```

## Geçersiz ARIA niteliği

- **Kural:** `aria-valid-attr`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Nitelik adı yanlış yazılmış ya da böyle bir nitelik yok.

```html
<button aria-label="Kapat">×</button>
```

## Sunum rolü çelişkili

- **Kural:** `presentation-role-conflict`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Süs olarak işaretlenen öğe odaklanabilir ya da ARIA niteliği taşıyor; rol yok sayılır.

```html
<img src="cizgi.svg" alt="" />
```

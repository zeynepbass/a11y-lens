# Form etiketleri

## Form alanının etiketi yok

- **Kural:** `label`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html), [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar, Bilişsel ve öğrenme güçlüğü olanlar

Ekran okuyucu bu alana ne yazılacağını söyleyemez; sesli komutla da alana ulaşılamaz. Placeholder etiket yerine geçmez.

```html
<label for="eposta">E-posta</label> <input id="eposta" type="email" />
```

## Açılır listenin adı yok

- **Kural:** `select-name`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Sesli komut kullananlar

Seçim listesinin neyi seçtirdiği bildirilmiyor.

```html
<label for="sehir">Şehir</label>
<select id="sehir">
  …
</select>
```

## Alanın görünür etiketi yok

- **Kural:** `label-title-only`
- **WCAG:** [3.3.2 Etiketler veya Yönergeler (A)](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Az gören kullanıcılar, Bilişsel ve öğrenme güçlüğü olanlar

Yalnızca title ya da aria-describedby ile etiketlenen alanın ne olduğu ekranda görünmüyor.

```html
<label for="telefon">Telefon</label> <input id="telefon" type="tel" />
```

## Alanın birden fazla etiketi var

- **Kural:** `form-field-multiple-labels`
- **WCAG:** [3.3.2 Etiketler veya Yönergeler (A)](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

Yardımcı teknolojiler bu etiketlerden hangisini okuyacağı konusunda tutarsız davranır.

```html
<label for="ad">Ad soyad</label> <input id="ad" />
```

## autocomplete değeri geçersiz

- **Kural:** `autocomplete-valid`
- **WCAG:** [1.3.5 Girdi Amacını Belirleme (AA)](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Bilişsel ve öğrenme güçlüğü olanlar, Motor engelli kullanıcılar

Doğru değer verilirse tarayıcı alanı kullanıcı yerine doldurabilir.

```html
<input type="email" autocomplete="email" />
```

# Klavye erişimi

## Klavye odağı tuzağa düşüyor

- **Kural:** `lens-focus-trap`
- **WCAG:** [2.1.2 Klavye Tuzağı Yok (A)](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Yalnızca klavye kullananlar, Ekran okuyucu kullananlar, Motor engelli kullanıcılar

Tab tuşuna basıldıkça odak aynı öğelerde dönüyor ve sayfanın geri kalanına ulaşılamıyor. Fare kullanamayan biri burada sıkışıp kalır.

```html
field.addEventListener('keydown', (event) => { if (event.key === 'Tab') return;
handleShortcut(event); });
```

## Klavye odağı görünmüyor

- **Kural:** `lens-focus-invisible`
- **WCAG:** [2.4.7 Görünür Odak (AA)](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Yalnızca klavye kullananlar, Az gören kullanıcılar, Motor engelli kullanıcılar

Öğe odaklandığında görünümünde hiçbir değişiklik olmuyor. Klavyeyle gezen biri nerede olduğunu göremez.

```html
a:focus-visible { outline: 3px solid #1f4fd8; outline-offset: 3px; }
```

## Odak sırası görsel sırayla uyuşmuyor

- **Kural:** `lens-focus-order`
- **WCAG:** [2.4.3 Odak Sırası (A)](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Yalnızca klavye kullananlar, Ekran okuyucu kullananlar, Bilişsel ve öğrenme güçlüğü olanlar

Odak sayfada geriye sıçrıyor. Pozitif tabindex değerleri ya da CSS ile değiştirilen sıralama buna yol açar.

```html
<button type="submit">Kaydet</button>
```

## Öğe yalnızca fareyle kullanılabiliyor

- **Kural:** `lens-mouse-only`
- **WCAG:** [2.1.1 Klavye (A)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Yalnızca klavye kullananlar, Ekran okuyucu kullananlar, Motor engelli kullanıcılar, Sesli komut kullananlar

Tıklama olayı olan bu öğe klavyeyle odaklanamıyor. Düğme davranışı için button öğesi kullanın.

```html
<button type="button">Sepete ekle</button>
```

## Aynı kısayol birden çok öğede kullanılmış

- **Kural:** `accesskeys`
- **WCAG:** [2.1.4 Karakter Tuşu Kısayolları (A)](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Yalnızca klavye kullananlar, Ekran okuyucu kullananlar

accesskey değerleri çakıştığında hangi öğenin çalışacağı belirsizdir.

```html
<button accesskey="k">Kaydet</button>
```

## Tekrarlanan bloklar atlanamıyor

- **Kural:** `bypass`
- **WCAG:** [2.4.1 Blokları Atlama (A)](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Yalnızca klavye kullananlar, Ekran okuyucu kullananlar, Motor engelli kullanıcılar

Her sayfada aynı menüyü baştan geçmek zorunda kalmamak için bir içeriğe atla bağlantısı ya da main bölgesi gerekir.

```html
<a class="skip-link" href="#icerik">İçeriğe atla</a>
<main id="icerik">…</main>
```

## İçeriğe atla bağlantısı çalışmıyor

- **Kural:** `skip-link`
- **WCAG:** [2.4.1 Blokları Atlama (A)](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Yalnızca klavye kullananlar, Ekran okuyucu kullananlar

Bağlantının hedefi sayfada yok ya da odaklanamıyor.

```html
<a href="#icerik">İçeriğe atla</a>
<main id="icerik" tabindex="-1">…</main>
```

## Pozitif tabindex kullanılmış

- **Kural:** `tabindex`
- **WCAG:** [2.4.3 Odak Sırası (A)](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Yalnızca klavye kullananlar, Ekran okuyucu kullananlar

Sıfırdan büyük tabindex doğal odak sırasını bozar ve odağın beklenmedik yerlere atlamasına neden olur.

```html
<button tabindex="0">Devam et</button>
```

## Kaydırılabilir alana klavyeyle ulaşılamıyor

- **Kural:** `scrollable-region-focusable`
- **WCAG:** [2.1.1 Klavye (A)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html), [2.1.3 Klavye (İstisnasız) (AAA)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard-no-exception.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Yalnızca klavye kullananlar

Fare tekerleği olmadan bu alanın içeriği görülemez.

```html
<div role="region" aria-label="Sipariş listesi" tabindex="0">…</div>
```

## Çerçevenin içeriğine klavyeyle ulaşılamıyor

- **Kural:** `frame-focusable-content`
- **WCAG:** [2.1.1 Klavye (A)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Yalnızca klavye kullananlar, Ekran okuyucu kullananlar

tabindex="-1" verilen çerçevede odaklanabilir öğeler var ama klavye kullanıcısı onlara erişemez.

```html
<iframe src="/form" title="İletişim formu"></iframe>
```

## Etkileşimli öğeler iç içe

- **Kural:** `nested-interactive`
- **WCAG:** [4.1.2 Ad, Rol, Değer (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Yalnızca klavye kullananlar

Düğme içinde bağlantı gibi iç içe denetimler ekran okuyucuda kaybolur ve odak davranışı tutarsızlaşır.

```html
<a href="/urun">Ürünü incele</a> <button type="button">Sepete ekle</button>
```

## Dokunma hedefi çok küçük

- **Kural:** `target-size`
- **WCAG:** [2.5.8 Hedef Boyutu (Asgari) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Motor engelli kullanıcılar, Az gören kullanıcılar

Hedef 24×24 pikselden küçük ve çevresinde yeterli boşluk yok. Eli titreyen kullanıcılar yanlış öğeye dokunabilir.

```html
button { min-width: 24px; min-height: 24px; }
```

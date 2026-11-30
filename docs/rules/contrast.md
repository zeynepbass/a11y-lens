# Kontrast ve renk

## Metin kontrastı yetersiz

- **Kural:** `color-contrast`
- **WCAG:** [1.4.3 Kontrast (Asgari) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Az gören kullanıcılar, Renk körü kullanıcılar

Metin ile arka plan arasındaki ışıklılık farkı çok az. Az gören kullanıcılar ya da güneş altında telefona bakan herkes bu metni okumakta zorlanır.

```html
<p style="color: #595959; background: #ffffff">Okunabilir metin</p>
```

## Bağlantı yalnızca renkle ayırt ediliyor

- **Kural:** `link-in-text-block`
- **WCAG:** [1.4.1 Renk Kullanımı (A)](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Az gören kullanıcılar, Renk körü kullanıcılar

Paragraf içindeki bağlantı çevresindeki metinden sadece rengiyle ayrılıyor. Renkleri ayırt edemeyen biri bunun tıklanabilir olduğunu anlayamaz.

```html
<a href="/kosullar" style="text-decoration: underline">Kullanım koşulları</a>
```

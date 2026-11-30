# Dil

## Sayfanın dili belirtilmemiş

- **Kural:** `html-has-lang`
- **WCAG:** [3.1.1 Sayfanın Dili (A)](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Bilişsel ve öğrenme güçlüğü olanlar

Ekran okuyucu hangi dilin telaffuz kurallarını kullanacağını bilemez.

```html
<html lang="tr"></html>
```

## Sayfa dili geçersiz

- **Kural:** `html-lang-valid`
- **WCAG:** [3.1.1 Sayfanın Dili (A)](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Bilişsel ve öğrenme güçlüğü olanlar

lang değeri geçerli bir dil kodu değil.

```html
<html lang="tr"></html>
```

## lang ve xml:lang uyuşmuyor

- **Kural:** `html-xml-lang-mismatch`
- **WCAG:** [3.1.1 Sayfanın Dili (A)](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar

İki nitelik aynı dili göstermelidir.

```html
<html lang="tr" xml:lang="tr"></html>
```

## Bölüm dili geçersiz

- **Kural:** `valid-lang`
- **WCAG:** [3.1.2 Bölümlerin Dili (AA)](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Bilişsel ve öğrenme güçlüğü olanlar

lang niteliği geçerli bir dil kodu içermiyor.

```html
<span lang="en">coming soon</span>
```

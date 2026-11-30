# Başlık hiyerarşisi

## Başlık seviyesi atlanmış

- **Kural:** `heading-order`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar, Bilişsel ve öğrenme güçlüğü olanlar

Başlıklar bir içindekiler listesi gibi çalışır. Seviye atlanınca ekran okuyucu kullanıcısı bir bölümü kaçırdığını düşünür.

```html
<h2>Ürünler</h2>
<h3>Filtre kahve</h3>
```

## Başlık boş

- **Kural:** `empty-heading`
- **WCAG:** [2.4.6 Başlıklar ve Etiketler (AA)](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Ekran okuyucu bir başlık olduğunu söyler ama okunacak metin bulamaz.

```html
<h2>Öne çıkan ürünler</h2>
```

## Sayfada birinci düzey başlık yok

- **Kural:** `page-has-heading-one`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar, Bilişsel ve öğrenme güçlüğü olanlar

h1, sayfanın konusunu söyleyen ana başlıktır. Yokluğunda kullanıcı nerede olduğunu anlamakta zorlanır.

```html
<h1>Kuytu Kahve</h1>
```

## Tablo başlığı boş

- **Kural:** `empty-table-header`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Boş th hücresi, altındaki verilerin ne anlama geldiğini açıklamaz.

```html
<th scope="col">Fiyat</th>
```

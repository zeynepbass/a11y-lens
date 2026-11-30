# 0005. Üstel azalan, tekrara logaritmik skor

Durum: kabul edildi

## Bağlam

Öğe sayısına göre doğrusal ceza, tek bir şablondan gelen yüz hatayı yüz ayrı sorun gibi gösterir.

## Karar

`ceza = Σ ağırlık × çarpan × (1 + log2(adet) / 2)`, `skor = round(100 × e^(−ceza / 60))`. Ağırlıklar 10, 6, 3, 1; iyi uygulamalar yarım.

## Sonuçlar

Skor hiçbir zaman sıfırın altına inmez ve ilk düzeltmeler en çok puanı kazandırır. Yöntem uygulamadaki Yöntem sayfasında da anlatılır.

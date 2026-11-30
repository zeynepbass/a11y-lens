# 0006. Kontrast önerileri OKLCH uzayında

Durum: kabul edildi

## Bağlam

HSL’de açıklığı değiştirmek algılanan tonu kaydırır.

## Karar

Renk OKLCH’ye çevrilir, ton sabit tutulur, açıklık iki yönde ikili aramayla değiştirilir. Gamut dışına çıkan renkte yalnızca kroma azaltılır. 8 bit’e yuvarlanmış sonuç eşiği geçmek zorundadır; iki adaydan OKLab uzaklığı küçük olan seçilir.

## Sonuçlar

Öneriler özgün renge en yakın geçerli renktir. Hiçbir açıklık eşiğe ulaşamazsa öneri verilmez.

# 0010. Örnek sayfalar ağa çıkmadan taranır

Durum: kabul edildi

## Bağlam

Demo modu SSRF korumasını gevşetmeden, deploy olmadan da çalışmalı.

## Karar

Fixture dosyaları kurulumda tek bir JSON paketine dönüştürülür. Demo taramasında vekil sunucu `fixtures.a11y-lens.test` adını bu paketten yanıtlar. `.test` alan adı RFC 2606 ile ayrılmıştır.

## Sonuçlar

Yerel adreslere özel bir izin açılmaz. Sonuçlar her ortamda aynıdır, testler ve ekran görüntüleri buna dayanır.

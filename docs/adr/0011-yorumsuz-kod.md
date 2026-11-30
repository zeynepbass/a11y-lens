# 0011. Yorumsuz kod ve temizlik denetimi

Durum: kabul edildi

## Bağlam

Kaynakta yorum ve konsol çıktısı bulunmamalı; metin araması JSX metni ve adreslerde yanlış alarm verir.

## Karar

`scripts/check-clean.mjs` dosyaları TypeScript ile ayrıştırır ve her belirtecin önündeki boşluğu TypeScript scanner ile tarar. CSS, HTML, YAML ve JSON için satır kuralları vardır. ESLint satır içi yönergeleri de kapalıdır.

## Sonuçlar

Açıklamalar isimlere, README’ye ve bu klasöre taşınır. Yerel araç klasörleri `.gitignore` içinde köşeli parantezli glob kalıplarıyla yok sayılır.

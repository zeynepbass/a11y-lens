# 0015. MIT lisansına dönüş

Durum: kabul edildi

## Bağlam

[ADR 0013](0013-tescilli-lisans.md) ile proje v1.0.1 sürümünden itibaren tescilli lisansa geçmişti. Tescilli lisans, aracın başkaları tarafından denenmesini, paylaşılmasını ve katkı almasını zorlaştırıyor. Hak sahibi projenin yeniden açık kaynak olmasını istedi.

## Karar

`LICENSE` dosyası MIT lisans metniyle değiştirildi. Bütün paketlerin `license` alanı `MIT` oldu. Paketler `private` kalır ve npm’e yayımlanmaz. Türkçe öncelik kararı ([ADR 0013](0013-tescilli-lisans.md) ve [ADR 0014](0014-yalniz-turkce.md)) geçerliliğini korur.

## Sonuçlar

MIT lisansı bu değişikliği içeren sürüm ve sonrası için geçerlidir; bu sürümleri alanlara verilen izin geri alınamaz. v1.0.1 ve v1.0.2 tescilli lisansla yayımlanmıştı. axe-core (MPL-2.0) ve fontlar (OFL-1.1) kendi lisanslarına tabidir.

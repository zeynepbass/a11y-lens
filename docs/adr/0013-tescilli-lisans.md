# 0013. Tescilli lisans ve Türkçe öncelik

Durum: lisans kısmı [ADR 0015](0015-mit-lisans.md) ile değişti; Türkçe öncelik geçerli

## Bağlam

Proje ilk olarak MIT ile yayımlandı. Hak sahibi, diğer projesi Salonify ile aynı tescilli lisansın kullanılmasını ve bütün metinlerin Türkçe olmasını istedi.

## Karar

`LICENSE` dosyası Salonify lisans metniyle değiştirildi. Bütün paketler `private` yapıldı ve `SEE LICENSE IN LICENSE` alanını taşır. Arayüz, eklenti, CLI, iş akışları, belgeler ve betik çıktıları Türkçedir. İngilizce arayüzün kaldırılması için bkz. [ADR 0014](0014-yalniz-turkce.md).

## Sonuçlar

Lisans değişikliği v1.0.1 ve sonrası için geçerlidir. v1.0.0 sürümü MIT ile yayımlanmıştı. axe-core (MPL-2.0) ve fontlar (OFL-1.1) kendi lisanslarına tabidir.

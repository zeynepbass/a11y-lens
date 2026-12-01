# 0014. Yalnızca Türkçe arayüz

Durum: kabul edildi

## Bağlam

Site, CLI ve eklenti Türkçe ve İngilizce metinleri birlikte taşıyordu. Hak sahibi İngilizcenin tamamen kaldırılmasını istedi.

## Karar

İngilizce metinler, dil bağlantıları, `/en` adresleri ve CLI `--locale` seçeneği kaldırıldı. Kural, ölçüt ve seviye adları düz metin alanlarıdır. Web uygulamasında dil yönlendirmesi yoktur; next-intl yalnızca Türkçe mesajları okumak için kullanılır.

Kataloğun tanımadığı kurallar axe-core'un İngilizce açıklaması yerine Türkçe bir yedek başlıkla gösterilir.

## Sonuçlar

Rapor biçimi sürüm 2 oldu. Tarayıcıda saklanan eski raporlar veritabanı yükseltilirken silinir, eski paylaşım bağlantıları açılmaya devam eder. `/en` ile başlayan adresler 404 döner.

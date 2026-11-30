# 0002. SSRF koruması tarayıcının dışında, vekil sunucuda

Durum: kabul edildi

## Bağlam

Playwright `page.route` yönlendirmeleri yakalamaz ve Chromium adı kendisi yeniden çözer. Yalnızca adresi baştan doğrulamak DNS rebinding’e ve yönlendirmelere karşı yetersizdir.

## Karar

Her tarama için 127.0.0.1 üzerinde geçici bir vekil sunucu açılır ve Chromium’un bütün trafiği oradan geçer. Vekil her istekte adı çözer, çıkan adreslerin tümünü denetler ve bağlantıyı denetlenen adrese kurar. WebRTC ve QUIC vekili atlayamaz. Vekil ayrıca toplam indirme boyutunu sınırlar.

## Sonuçlar

Alt kaynaklar, yönlendirmeler ve betikle yapılan geçişler de aynı denetimden geçer. CLI kullanıcının kendi makinesinde çalıştığı için yerel adreslere izin verir.

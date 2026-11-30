# 0004. Veritabanı yok: IndexedDB ve URL hash

Durum: kabul edildi

## Bağlam

Ücretsiz kalması ve hiçbir verinin sunucuda tutulmaması isteniyor.

## Karar

Tam raporlar tarayıcıda IndexedDB’de (en çok 30) saklanır. Paylaşım için özet lz-string ile sıkıştırılıp `#r=` hash’ine yazılır. Hash sunucuya gönderilmez. Açılan özet Zod ile doğrulanır ve skor yeniden hesaplanır.

## Sonuçlar

Ekran görüntüsü ve klavye haritası bağlantıya sığmadığı için paylaşılan raporda yer almaz. Bozuk ya da kötü niyetli bağlantılar reddedilir.

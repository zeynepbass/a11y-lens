# 0008. Eklenti en az izinle çalışır

Durum: kabul edildi

## Bağlam

Eklentinin bütün sitelere erişim istemesi kullanıcı için gereksiz bir risktir.

## Karar

Yalnızca `activeTab`, `scripting`, `sidePanel` ve `storage` izinleri istenir. Kurallar, katalog, skor ve alt metin denetimi web uygulamasıyla ortaktır.

## Sonuçlar

Sayfa içinden gerçek Tab tuşu gönderilemediği için klavye yürüyüşü eklentide yoktur; skor bu yüzden birkaç puan farklı çıkabilir. Tarama için simgeye o sekmede bir kez tıklamak gerekir.

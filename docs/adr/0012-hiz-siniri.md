# 0012. Bellek içi hız ve eşzamanlılık sınırı

Durum: kabul edildi

## Bağlam

Redis ya da dış servis kullanılmayacak.

## Karar

IP başına beş dakikada on tarama, işlev başına iki eşzamanlı tarama. Anahtar Vercel’de `x-real-ip`; başka ortamda istemcinin yazabildiği başlıklara güvenilmez. Sınırlar `A11Y_LENS_RATE_LIMIT` ve `A11Y_LENS_MAX_CONCURRENT` ile değişir.

## Sonuçlar

Sınır işlev örneği başınadır; örnekler arasında paylaşılmaz. Ücretsiz bir demo için yeterlidir.

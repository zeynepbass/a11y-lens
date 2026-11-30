# 0009. Eklentinin web adresi ayarlanabilir

Durum: kabul edildi

## Bağlam

Rapor bağlantısı sayfa içeriği taşıdığı için kime ait olduğu bilinmeyen bir alan adına açılmamalı. `a11y-lens.vercel.app` bu projeye ait değil.

## Karar

Varsayılan adres derleme sırasında `VITE_WEB_URL` ile verilir, verilmezse `http://localhost:3000` olur. Yayın akışı bunu `A11Y_LENS_WEB_URL` depo değişkeninden okur. Kullanıcı yan panelde değiştirebilir.

## Sonuçlar

Deploy sonrasında depo değişkeni tanımlanıp yeni bir etiket atılmalıdır.

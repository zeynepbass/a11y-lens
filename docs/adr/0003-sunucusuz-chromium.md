# 0003. Sunucusuz ortamda @sparticuz/chromium

Durum: kabul edildi

## Bağlam

Vercel işlevlerinde normal Playwright Chromium bulunmaz.

## Karar

`VERCEL=1` ya da `AWS_LAMBDA_FUNCTION_NAME` varsa `@sparticuz/chromium`, yoksa yerel Playwright Chromium kullanılır. `A11Y_LENS_BROWSER=serverless` ile elle seçilebilir. CI bu yolu fixture sayfalarıyla ayrıca dener.

## Sonuçlar

İşlev paketi yaklaşık 94 MB olur ve sınırın altında kalır. İlk çağrıda arşivin açılması birkaç saniye sürer.

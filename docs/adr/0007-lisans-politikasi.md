# 0007. Üretimde istisnasız lisans listesi

Durum: kabul edildi

## Bağlam

Yalnızca MIT, Apache-2.0, BSD, ISC ve MPL-2.0 kabul ediliyor. Next.js’in `sharp` bağımlılığı LGPL, `caniuse-lite` bağımlılığı CC-BY-4.0.

## Karar

`sharp` pnpm override ile kaldırıldı ve görsel iyileştirme kapatıldı. `caniuse-lite` yerine Next.js’in gerçekten okuduğu arayüzü sağlayan yerel MIT paketi (`packages/browser-data`) bağlandı. Üretim bağımlılıklarında hiçbir istisna yoktur. Geliştirme araçlarının dolaylı bağımlılıkları için `scripts/license-policy.json` içinde adıyla sayılan kısa bir liste vardır.

## Sonuçlar

Geliştirme istisnaları kaçınılmazdır: istenen `license-checker-rseidelsohn` aracının kendisi BlueOak-1.0.0 ve CC-BY-3.0 lisanslı paketlere bağlıdır, ESLint Python-2.0 lisanslı `argparse` kullanır. Hepsi ücretsiz ve izin verici lisanslardır ve dağıtılan ürüne girmez. Fontlar SIL OFL 1.1 lisanslıdır; npm paketi değil, lisans metniyle birlikte depoda tutulan dosyalardır.

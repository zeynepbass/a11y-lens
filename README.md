# a11y-lens

Bir web sayfasını gerçek bir tarayıcıda açıp WCAG 2.2 maddelerine göre denetleyen, klavyeyle gezen ve düzeltme öneren erişilebilirlik aracı.

[![Sürekli entegrasyon](https://github.com/zeynepbass/a11y-lens/actions/workflows/ci.yml/badge.svg)](https://github.com/zeynepbass/a11y-lens/actions/workflows/ci.yml)
[![Öz denetim](https://github.com/zeynepbass/a11y-lens/actions/workflows/self-audit.yml/badge.svg)](https://github.com/zeynepbass/a11y-lens/actions/workflows/self-audit.yml)
[![Öz denetim skoru](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fzeynepbass%2Fa11y-lens%2Fmain%2Fdocs%2Fbadges%2Fself-audit.json)](scripts/self-audit.mjs)
[![Kapsam](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fzeynepbass%2Fa11y-lens%2Fmain%2Fdocs%2Fbadges%2Fcoverage.json)](scripts/coverage-badge.mjs)
[![Lisans: tüm hakları saklıdır](https://img.shields.io/badge/lisans-tescilli-1f4fd8)](LICENSE)

![Kuytu Kahve örnek sayfasının denetim raporu](docs/screenshots/report-light.png)

## Hızlı deneme

Canlı demo henüz yayında değil. Kendi Vercel Hobby hesabınızda yayınlamak için [deploy adımlarına](#deploy) bakın. Yerelde iki komut yeterli:

```bash
pnpm i && pnpm exec playwright install chromium
pnpm dev
```

`http://localhost:3000` adresinde **Örnek sayfayı tara** düğmesine basın. Örnek sayfalar internete çıkmadan taranır, sonuçlar gerçektir.

| Örnek sayfa        | Skor | Öne çıkan hatalar                                     |
| ------------------ | ---: | ----------------------------------------------------- |
| Kahve dükkânı      |    8 | Kontrast, alt metin, yalnızca fareyle çalışan öğe     |
| Bölgeler           |   43 | Ana bölge, dil ve başlık eksikliği, geçersiz rol      |
| Görseller          |   44 | Eksik ve anlamsız alt metinler                        |
| Formlar            |   48 | Etiketsiz alanlar, adsız düğme                        |
| Klavye             |   51 | Odak tuzağı, görünmeyen odak, pozitif tabindex        |
| Kontrast           |   72 | Altı düşük kontrast, yalnızca renkle ayrılan bağlantı |
| Başlıklar          |   93 | Atlanan seviyeler, boş başlık, h1 eksikliği           |
| Erişilebilir sürüm |  100 | Otomatik denetimde sorun yok                          |

## Neler kontrol ediliyor

| Alan               | Ne aranıyor                                                                 | WCAG 2.2                           |
| ------------------ | --------------------------------------------------------------------------- | ---------------------------------- |
| Kontrast ve renk   | Yetersiz metin kontrastı, yalnızca renkle ayrılan bağlantılar               | 1.4.1, 1.4.3                       |
| Alternatif metin   | Eksik, dosya adı gibi ya da anlamsız alt metinler, altyazısız video         | 1.1.1, 1.2.2, 2.4.4                |
| Başlık hiyerarşisi | Atlanan seviye, boş başlık, h1 eksikliği                                    | 1.3.1, 2.4.6                       |
| Klavye erişimi     | Odak tuzağı, görünmeyen odak, odak sırası, fareye bağımlı öğe, hedef boyutu | 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.5.8  |
| Landmark bölgeleri | Eksik, yinelenen ya da iç içe bölgeler                                      | 1.3.1, 2.4.1                       |
| Form etiketleri    | Etiketsiz alanlar, geçersiz autocomplete                                    | 1.3.5, 3.3.2, 4.1.2                |
| Ad, rol ve değer   | Adsız düğme ve bağlantılar, hatalı ARIA kullanımı                           | 2.4.4, 2.5.3, 4.1.2                |
| Yapı, medya ve dil | Liste ve tablo yapısı, yakınlaştırma engeli, otomatik ses, sayfa dili       | 1.4.2, 1.4.4, 1.4.12, 2.2.1, 3.1.1 |

Bütün kurallar Türkçe açıklama ve doğru kod örnekleriyle [docs/rules](docs/rules/README.md) altındadır. Otomatik denetim her sorunu bulamaz; ekran okuyucuyla ve gerçek kullanıcılarla denemenin yerini tutmaz.

## Ekran görüntüleri

Görüntülerin tamamı `pnpm screenshots` ile örnek sayfaların gerçek taramalarından alınır.

| Ana sayfa                                     | Tarama ilerlemesi                                             |
| --------------------------------------------- | ------------------------------------------------------------- |
| ![Ana sayfa](docs/screenshots/home-light.png) | ![Adım adım tarama ilerlemesi](docs/screenshots/progress.png) |

| Rapor ve sorun kartı                                         | Klavye tab haritası                                                          |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| ![Öğe görüntüsüyle sorun kartı](docs/screenshots/issues.png) | ![Numaralı ve oklu klavye haritası](docs/screenshots/keyboard-map-light.png) |

| Başlık ağacı                                                                   | Kontrast önerisi                                           |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| ![Atlanan seviyeleri gösteren başlık ağacı](docs/screenshots/heading-tree.png) | ![AA ve AAA renk önerileri](docs/screenshots/contrast.png) |

| Renk körlüğü simülasyonu                                       | Alt metin denetimi                                       |
| -------------------------------------------------------------- | -------------------------------------------------------- |
| ![Protanopi simülasyonu](docs/screenshots/color-blindness.png) | ![Alt metinlerin listesi](docs/screenshots/alt-text.png) |

| Geçmiş                                          | Karşılaştırma                                                  |
| ----------------------------------------------- | -------------------------------------------------------------- |
| ![Tarama geçmişi](docs/screenshots/history.png) | ![İki taramanın karşılaştırması](docs/screenshots/compare.png) |

| Eklenti paneli                                                          | Sayfada işaretleme                                                         |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| ![Chrome eklentisinin yan paneli](docs/screenshots/extension-panel.png) | ![Sayfada işaretlenen sorunlar](docs/screenshots/extension-highlights.png) |

| Koyu tema: ana sayfa                                     | Koyu tema: rapor                                       |
| -------------------------------------------------------- | ------------------------------------------------------ |
| ![Koyu temada ana sayfa](docs/screenshots/home-dark.png) | ![Koyu temada rapor](docs/screenshots/report-dark.png) |

| Mobil ana sayfa                                            | Mobil rapor                                              | Mobil koyu tema                                             |
| ---------------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------- |
| ![Mobil ana sayfa](docs/screenshots/mobile-home-light.png) | ![Mobil rapor](docs/screenshots/mobile-report-light.png) | ![Mobil koyu tema](docs/screenshots/mobile-report-dark.png) |

## Skor nasıl hesaplanıyor

```text
ceza = Σ ağırlık × çarpan × (1 + log2(adet) / 2)
skor = round(100 × e^(−ceza / 60))
```

| Ciddiyet | Ağırlık | Tek başına skor |
| -------- | ------: | --------------: |
| Kritik   |      10 |              85 |
| Ciddi    |       6 |              90 |
| Orta     |       3 |              95 |
| Düşük    |       1 |              98 |

İyi uygulama önerilerinin çarpanı 0,5, diğerlerinin 1’dir. Aynı sorunun 4 öğede tekrarı tek öğenin iki katı, 16 öğede tekrarı üç katı ceza verir. Gerekçe: [ADR 0005](docs/adr/0005-skor-formulu.md).

## Chrome eklentisi

1. [Releases](https://github.com/zeynepbass/a11y-lens/releases/latest) sayfasından `a11y-lens-extension.zip` dosyasını indirip açın.
2. `chrome://extensions` adresine gidin ve **Developer mode** seçeneğini açın.
3. **Load unpacked** düğmesine basıp `a11y-lens-extension` klasörünü seçin.
4. Denetlemek istediğiniz sekmede araç çubuğundaki a11y-lens simgesine tıklayın ve **Bu sekmeyi tara** düğmesine basın.

Eklenti sorunları yan panelde listeler, sayfada işaretler ve **Raporu web’de aç** ile özeti web uygulamasına taşır. Web adresi panelin Ayarlar bölümünden değiştirilir. Eklenti yalnızca `activeTab`, `scripting`, `sidePanel` ve `storage` izinlerini ister. Klavye yürüyüşü web ve CLI sürümlerindedir.

## CLI

Release içindeki paket Node.js 22.14 ve üstüyle doğrudan çalışır:

```bash
npx playwright-core@1.65.1 install chromium
npx --yes https://github.com/zeynepbass/a11y-lens/releases/latest/download/a11y-lens-cli.tgz https://example.com --threshold 90 --format html --output rapor.html
```

Depo içinden `pnpm scan <url>` kullanılabilir.

| Seçenek                       | Açıklama                                     |
| ----------------------------- | -------------------------------------------- |
| `--threshold <0-100>`         | Skor bu değerin altındaysa çıkış kodu 1 olur |
| `--format <text\|json\|html>` | Çıktı biçimi                                 |
| `--output`, `-o <dosya>`      | Raporu dosyaya yazar                         |
| `--locale <tr\|en>`           | Rapor dili                                   |
| `--timeout <saniye>`          | Süre sınırı, varsayılan 60                   |
| `--dark`                      | Koyu renk düzeniyle tarar                    |

Çıkış kodları: 0 başarılı, 1 eşik altında, 2 tarama hatası.

### GitHub Actions örneği

```yaml
name: Erişilebilirlik
on: [push]
jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/setup-node@v7
        with:
          node-version: 22
      - run: npx --yes playwright-core@1.65.1 install --with-deps chromium
      - run: >
          npx --yes https://github.com/zeynepbass/a11y-lens/releases/latest/download/a11y-lens-cli.tgz
          https://example.com --threshold 90 --format html --output rapor.html
      - uses: actions/upload-artifact@v7
        if: always()
        with:
          name: erisilebilirlik-raporu
          path: rapor.html
```

## Güvenlik

- **SSRF koruması:** Tarayıcının bütün trafiği, her tarama için açılan bir vekil sunucudan geçer. Vekil adı kendisi çözer, çıkan bütün adresleri denetler ve bağlantıyı denetlenen adrese kurar. Yönlendirmeler, alt kaynaklar ve betikle yapılan geçişler de aynı denetime girer; DNS rebinding işe yaramaz.
- **Engellenenler:** `localhost`, 10/8, 172.16/12, 192.168/16, 127/8, 169.254/16, 100.64/10, çok noktaya yayın ve ayrılmış aralıklar, `::1`, `fc00::/7`, `fe80::/10`, IPv4 gömülü IPv6 adresleri, `.local` ve `.internal` adları.
- **Portlar:** yalnızca 80, 443, 8080 ve 8443. Kullanıcı adı ya da parola içeren adresler reddedilir.
- **Limitler:** IP başına 5 dakikada 10 tarama, işlev başına 2 eşzamanlı tarama, 50 saniye toplam süre, 30 MB toplam indirme, 8000 piksel ekran görüntüsü.
- **Veri:** Sunucuda hiçbir şey saklanmaz. Raporlar tarayıcıda IndexedDB’dedir; paylaşım özeti URL hash’indedir ve sunucuya gönderilmez.
- **Başlıklar:** İçerik güvenlik politikası, `X-Frame-Options`, `nosniff`, `Referrer-Policy` ve `Permissions-Policy`.

## Mimari

```mermaid
flowchart LR
  user[Kullanıcı] --> web[apps/web]
  user --> extension[apps/extension]
  user --> cli[packages/cli]
  web -->|"POST /api/scan, NDJSON"| scanner[packages/scanner]
  cli --> scanner
  scanner --> proxy[Korumalı vekil sunucu]
  proxy --> chromium[Chromium ve axe-core]
  proxy -->|"fixtures.a11y-lens.test"| fixtures[apps/fixtures]
  proxy -->|"yalnızca genel adresler"| internet[(İnternet)]
  scanner --> core[packages/core]
  extension --> core
  extension -->|"aynı sayfa araçları"| scanner
  web --> core
  web --> ui[packages/ui]
  extension --> ui
  web --> indexeddb[(IndexedDB)]
  extension -->|"#r= özet"| web
```

## Teknolojiler

Next.js (App Router), React, TypeScript (strict), Tailwind CSS v4, Radix UI, TanStack Query, Zustand, Zod, next-intl, playwright-core, axe-core, @sparticuz/chromium, Vite, esbuild, Storybook, Vitest, Testing Library, Playwright, ESLint, Prettier, Husky, commitlint.

### Kurulum ve komutlar

```bash
pnpm i
pnpm exec playwright install chromium
```

| Komut                 | Ne yapar                                                  |
| --------------------- | --------------------------------------------------------- |
| `pnpm dev`            | Web uygulamasını başlatır                                 |
| `pnpm scan <url>`     | CLI’ı derleyip adresi tarar                               |
| `pnpm test`           | Birim ve entegrasyon testleri                             |
| `pnpm test:coverage`  | Kapsam raporu, %80 alt sınırıyla                          |
| `pnpm build`          | Bütün paketleri derler                                    |
| `pnpm e2e`            | Playwright testleri, önce `pnpm build` gerekir            |
| `pnpm self-audit`     | Uygulamayı kendi CLI’ı ile denetler, 95 altında başarısız |
| `pnpm check-clean`    | Yorum ve konsol kullanımını arar                          |
| `pnpm check-licenses` | Bağımlılık lisanslarını denetler                          |
| `pnpm storybook`      | Tasarım sistemi belgeleri                                 |
| `pnpm fixtures`       | Örnek sayfaları 4100 portunda sunar                       |
| `pnpm screenshots`    | README görsellerini yeniler, önce `pnpm build` gerekir    |
| `pnpm docs:rules`     | Kural belgelerini katalogdan üretir                       |
| `pnpm verify`         | CI’daki bütün denetimler                                  |

### Deploy

1. [vercel.com/new](https://vercel.com/new) sayfasında GitHub ile giriş yapıp Hobby (ücretsiz) hesabını seçin.
2. `zeynepbass/a11y-lens` deposunu içe aktarın.
3. **Root Directory** olarak `apps/web` seçin ve “Include files outside the root directory” seçeneğini açık bırakın. Diğer ayarlar `apps/web/vercel.json` içindedir; ortam değişkeni gerekmez.
4. **Deploy** düğmesine basın.
5. Adresi depoya tanıtın: `gh repo edit zeynepbass/a11y-lens --homepage https://ADRES` ve `gh variable set A11Y_LENS_WEB_URL --body https://ADRES`. Sonraki sürüm etiketinde eklenti bu adresle derlenir.

## Klasör yapısı

```text
apps/
  web/            Next.js uygulaması
  extension/      Chrome MV3 eklentisi
  fixtures/       Bilerek erişilemez yazılmış örnek sayfalar
packages/
  core/           Tipler, WCAG eşlemesi, skor, kontrast, SSRF kuralları, açıklamalar
  scanner/        Playwright tarayıcısı, korumalı vekil, klavye yürüyüşü
  ui/             Tasarım token’ları, bileşenler, Storybook
  cli/            Komut satırı aracı
  browser-data/   Next.js için yerel tarayıcı verisi arayüzü
docs/             ADR’ler, kural belgeleri, ekran görüntüleri, rozetler
e2e/              Playwright testleri
scripts/          Denetim ve üretim betikleri
```

## Mimari kararlar

- [0001. Kaynak olarak tüketilen pnpm monorepo](docs/adr/0001-monorepo-kaynak-paketler.md)
- [0002. SSRF koruması tarayıcının dışında, vekil sunucuda](docs/adr/0002-ssrf-vekil-sunucu.md)
- [0003. Sunucusuz ortamda @sparticuz/chromium](docs/adr/0003-sunucusuz-chromium.md)
- [0004. Veritabanı yok: IndexedDB ve URL hash](docs/adr/0004-veritabansiz-saklama.md)
- [0005. Üstel azalan, tekrara logaritmik skor](docs/adr/0005-skor-formulu.md)
- [0006. Kontrast önerileri OKLCH uzayında](docs/adr/0006-oklch-kontrast.md)
- [0007. Üretimde istisnasız lisans listesi](docs/adr/0007-lisans-politikasi.md)
- [0008. Eklenti en az izinle çalışır](docs/adr/0008-eklenti-kapsami.md)
- [0009. Eklentinin web adresi ayarlanabilir](docs/adr/0009-web-adresi.md)
- [0010. Örnek sayfalar ağa çıkmadan taranır](docs/adr/0010-sanal-fixture-sunucusu.md)
- [0011. Yorumsuz kod ve temizlik denetimi](docs/adr/0011-yorumsuz-kod.md)
- [0012. Bellek içi hız ve eşzamanlılık sınırı](docs/adr/0012-hiz-siniri.md)
- [0013. Tescilli lisans ve Türkçe öncelik](docs/adr/0013-tescilli-lisans.md)

## Lisans

Telif Hakkı (c) 2026 Zeynep Baş. Tüm hakları saklıdır. Yazılım tescillidir; kullanım izni talepleri hak sahibine yazılı olarak iletilmelidir. Ayrıntılar [LICENSE](LICENSE) dosyasındadır.

Üçüncü taraf bileşenler kendi lisanslarına tabidir.

### Teşekkür

- Kural motoru [axe-core](https://github.com/dequelabs/axe-core), Deque Systems tarafından geliştirilir ve MPL-2.0 lisanslıdır.
- Arayüz fontları [Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/) ve [JetBrains Mono](https://www.jetbrains.com/lp/mono/), SIL OFL 1.1 lisanslıdır; lisans metinleri [packages/ui/fonts](packages/ui/fonts) içindedir.
- Renk körlüğü matrisleri Machado, Oliveira ve Fernandes’in 2009 tarihli çalışmasına dayanır.

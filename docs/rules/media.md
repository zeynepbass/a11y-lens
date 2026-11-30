# Medya ve hareket

## blink öğesi kullanılmış

- **Kural:** `blink`
- **WCAG:** [2.2.2 Duraklat, Durdur, Gizle (A)](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Bilişsel ve öğrenme güçlüğü olanlar, Az gören kullanıcılar

Yanıp sönen içerik dikkat dağıtır ve durdurulamaz.

```html
<strong>İndirim</strong>
```

## Kayan yazı kullanılmış

- **Kural:** `marquee`
- **WCAG:** [2.2.2 Duraklat, Durdur, Gizle (A)](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Bilişsel ve öğrenme güçlüğü olanlar, Motor engelli kullanıcılar

Hareket eden metin okunması ve tıklanması zor bir içeriktir.

```html
<p>Bugün kargo ücretsiz</p>
```

## Sayfa kendiliğinden yenileniyor

- **Kural:** `meta-refresh`
- **WCAG:** [2.2.1 Ayarlanabilir Zamanlama (A)](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Bilişsel ve öğrenme güçlüğü olanlar

Kullanıcı okumayı bitirmeden sayfa değişebilir.

```html
<a href="/yeni-adres">Yeni sayfaya git</a>
```

## Ses kendiliğinden çalıyor

- **Kural:** `no-autoplay-audio`
- **WCAG:** [1.4.2 Ses Kontrolü (A)](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html)
- **Tür:** WCAG ihlali
- **Etkilenenler:** Ekran okuyucu kullananlar, Bilişsel ve öğrenme güçlüğü olanlar

Otomatik çalan ses ekran okuyucunun sesini bastırır.

```html
<audio src="yayin.mp3" controls></audio>
```

# Landmark bölgeleri

## Ana içerik bölgesi yok

- **Kural:** `landmark-one-main`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Ekran okuyucu kullanıcıları main bölgesine tek tuşla atlar. Bu bölge olmadan içeriği aramak zorunda kalırlar.

```html
<main>…</main>
```

## İçerik bir landmark bölgesinin dışında

- **Kural:** `region`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Hiçbir bölgeye ait olmayan içerik, bölgeler arasında gezen ekran okuyucu kullanıcıları tarafından kolayca kaçırılır.

```html
<main><p>İçerik</p></main>
```

## Banner bölgesi başka bir bölgenin içinde

- **Kural:** `landmark-banner-is-top-level`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Site üst bilgisi en üst düzeyde olmalıdır.

```html
<body>
  <header>…</header>
  <main>…</main>
</body>
```

## Contentinfo bölgesi başka bir bölgenin içinde

- **Kural:** `landmark-contentinfo-is-top-level`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Site alt bilgisi en üst düzeyde olmalıdır.

```html
<body>
  <main>…</main>
  <footer>…</footer>
</body>
```

## Main bölgesi başka bir bölgenin içinde

- **Kural:** `landmark-main-is-top-level`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Ana içerik bölgesi başka bir landmark içine yerleştirilmemelidir.

```html
<body>
  <nav>…</nav>
  <main>…</main>
</body>
```

## Birden fazla banner bölgesi var

- **Kural:** `landmark-no-duplicate-banner`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Sayfada yalnızca bir site üst bilgisi olmalıdır.

```html
<header>…</header>
```

## Birden fazla contentinfo bölgesi var

- **Kural:** `landmark-no-duplicate-contentinfo`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Sayfada yalnızca bir site alt bilgisi olmalıdır.

```html
<footer>…</footer>
```

## Birden fazla main bölgesi var

- **Kural:** `landmark-no-duplicate-main`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Ana içerik bölgesi tek olmalıdır.

```html
<main>…</main>
```

## Aynı türde bölgeler ayırt edilemiyor

- **Kural:** `landmark-unique`
- **WCAG:** [1.3.1 Bilgi ve İlişkiler (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Tür:** İyi uygulama
- **Etkilenenler:** Ekran okuyucu kullananlar

Aynı role sahip bölgelere farklı adlar verilmelidir.

```html
<nav aria-label="Ana menü">…</nav>
<nav aria-label="Alt menü">…</nav>
```

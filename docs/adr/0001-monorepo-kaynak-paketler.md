# 0001. Kaynak olarak tüketilen pnpm monorepo

Durum: kabul edildi

## Bağlam

Web, eklenti ve CLI aynı motoru kullanıyor. Her paketi ayrı derlemek hem yavaş hem de sürüm kaymasına açıktı.

## Karar

İç paketler (`core`, `scanner`, `ui`, `fixtures`) TypeScript kaynağını doğrudan dışa aktarır. Derlemeyi son uygulama yapar: Next.js `transpilePackages`, Vite ve esbuild.

## Sonuçlar

Ara derleme adımı yok. Bu paketler tek başına npm’e yayımlanamaz; yalnızca CLI tek dosya olarak paketlenir.

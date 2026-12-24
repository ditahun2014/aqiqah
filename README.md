# Website Aqiqah (Astro)

Website jasa aqiqah statis, dibuat dengan Astro + skill frontend-design (Anthropic),
diarahkan ke skor PageSpeed/Lighthouse 100.

## Cara menjalankan

```bash
npm install
npm run dev     # pengembangan
npm run build   # hasil statis di folder dist/
```

## Ganti data usaha

Semua nama usaha, nomor WhatsApp, kota, paket, dan harga ada di
`src/data/site.ts` — saat ini masih **contoh/placeholder**, ganti sebelum publikasi.
Domain canonical ada di `astro.config.mjs` (`site:`).

## Kenapa bisa 100

- Statis murni, **nol JavaScript** dikirim ke browser (FAQ memakai `<details>` bawaan)
- Semua CSS di-inline ke HTML, tidak ada request render-blocking
- Font sistem, tidak ada unduhan webfont (CLS 0)
- Semua visual SVG inline, tidak ada gambar eksternal
- `public/_headers` memberi cache immutable untuk aset ber-hash di Cloudflare Pages

Deploy: hubungkan repo ke Cloudflare Pages (build `npm run build`, output `dist`),
atau upload folder `dist/` ke hosting statis mana pun.

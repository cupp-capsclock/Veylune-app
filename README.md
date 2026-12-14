<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.png">
  <img src="docs/logo-light.png" width="160" alt="Logo Veylune">
</picture>

# Veylune Web

**Music, Beyond Limits.**

Website resmi aplikasi musik Veylune untuk Android, dibuat oleh **MkdirCup**.


[Fitur](#fitur) · [Teknologi](#teknologi) · [Menjalankan](#menjalankan) · [Konfigurasi](#konfigurasi)

</div>

## Fitur

- Desain editorial monokrom yang mengutamakan tampilan HP
- Tema Light, Dark, dan System Default lewat ikon gear
- Fitur bernomor dan galeri screenshot (masih berupa placeholder)
- Animasi scroll ringan berbasis CSS dan IntersectionObserver
- Informasi produk dan area unduhan APK (status: Coming Soon)
- SEO: metadata, Open Graph, Twitter Card, sitemap, dan robots

## Teknologi

<div align="center">

<table>
<tr><td align="center" width="90"><img src="docs/icons/nextjs.svg" width="48" height="48" alt="Next.js"><br><sub>Next.js</sub></td><td align="center" width="90"><img src="docs/icons/react.svg" width="48" height="48" alt="React"><br><sub>React</sub></td><td align="center" width="90"><img src="docs/icons/typescript.svg" width="48" height="48" alt="TypeScript"><br><sub>TypeScript</sub></td><td align="center" width="90"><img src="docs/icons/tailwind.svg" width="48" height="48" alt="Tailwind"><br><sub>Tailwind</sub></td></tr>
</table>
<table>
<tr><td align="center" width="90"><img src="docs/icons/lucide.svg" width="48" height="48" alt="Lucide"><br><sub>Lucide</sub></td><td align="center" width="90"><img src="docs/icons/themes.svg" width="48" height="48" alt="next-themes"><br><sub>next-themes</sub></td><td align="center" width="90"><img src="docs/icons/vercel.svg" width="48" height="48" alt="Vercel"><br><sub>Vercel</sub></td></tr>
</table>

</div>

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build produksi
```

## Struktur

```
src/
├── app/          halaman, metadata, sitemap, robots
├── assets/       logo
├── components/   komponen dipakai ulang
├── config/       data aplikasi dan gambar
├── hooks/  lib/  utilitas
├── sections/     bagian halaman
└── styles/       CSS global
```

## Konfigurasi

Semua ada di `src/config/site.ts`:

- **APK:** isi `download.apkUrl`, versi, tanggal rilis, dan ukuran file.
- **Screenshot:** taruh gambar di `public/screenshots/`, lalu isi `src` pada `screenshots` atau `featureImages`.

## Pembuat

Designed and developed by **MkdirCup**.

© 2026 Veylune. All rights reserved.

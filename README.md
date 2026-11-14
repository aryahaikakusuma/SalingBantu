# SalingBantu

Platform donasi berbasis kebutuhan nyata. Yayasan menuliskan wishlist kebutuhan spesifik, donatur memilih item yang ingin dibantu — kirim barang atau danai pembeliannya — lalu penerimaan dikonfirmasi yayasan.

Situs ini adalah **prototipe frontend**. Data yayasan masih contoh dan belum ada backend, autentikasi, payment gateway, atau pengiriman sungguhan.

## Stack

- Next.js 16 (App Router, React Server Components)
- React 19 + TypeScript strict
- Tailwind CSS 4
- Radix UI untuk dialog dan label
- lucide-react untuk ikon
- Bun sebagai package manager
- Vercel sebagai target deploy

Tidak ada framework full-stack tambahan di atas Next, tidak ada runtime Cloudflare Worker, dan tidak ada paket template generator. Font di-self-host lewat `next/font`, jadi tidak ada request ke domain pihak ketiga.

## Struktur

```text
app/
  layout.tsx              Root layout, metadata, font
  page.tsx                Beranda
  jelajah/page.tsx        Direktori yayasan (filter lewat query string)
  yayasan/[slug]/page.tsx Detail yayasan, wishlist, bukti penerimaan
  not-found.tsx           Halaman 404
  error.tsx               Error boundary
  globals.css             Token desain Tailwind 4
src/
  components/site/        Komponen khusus SalingBantu
  components/ui/          Komponen UI dasar
  data/yayasan.ts         Data contoh (satu-satunya sumber data)
  lib/queries.ts          Lapisan query, satu-satunya pintu ke data
  lib/format.ts           Format rupiah, tanggal, angka
legacy/                   Prototipe TanStack Start sebelumnya (arsip, tidak dibangun)
```

## Menjalankan

```bash
bun install
bun run dev        # http://localhost:3000
```

Pemeriksaan sebelum deploy:

```bash
bun run typecheck
bun run lint
bun run build
bun run audit
```

## Keamanan

Header keamanan dipasang di `next.config.ts`: Content-Security-Policy, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, COOP, dan HSTS. `X-Powered-By` dimatikan.

Aturan yang dijaga:

- Tidak memakai `dangerouslySetInnerHTML`, `eval`, atau script pihak ketiga.
- Tidak ada form yang mengirim data. Modal donasi murni simulasi dan tidak menyimpan input.
- Tidak ada kunci rahasia di repo; tidak ada `.env` yang dibutuhkan.
- CSP memakai `script-src 'self' 'unsafe-inline'` karena Next menyisipkan bootstrap script inline dan opsi nonce memaksa semua halaman jadi dinamis. Risikonya kecil selama tidak ada konten pengguna dan tidak ada script eksternal.

## Mengganti data ke backend

Semua halaman memanggil `src/lib/queries.ts`, tidak pernah mengimpor `src/data/yayasan.ts` langsung. Saat Supabase (atau backend lain) dipakai, cukup ubah isi `queries.ts` menjadi panggilan database; komponen dan halaman tidak perlu disentuh.

## Lisensi data contoh

Nama yayasan, kebutuhan, dan bukti penerimaan pada repo ini fiktif dan hanya untuk demonstrasi.

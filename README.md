# crootagent.github.io

Landing page resmi untuk **Lontar CLI**: asisten coding terminal dan workspace dokumen lokal berbasis Rust (`CRootAgent/crootagent`).

## Arsitektur Web

- **Framework:** Vite + React
- **Runtime & Data Browser:** [CrootJS v0.0.28](https://croot.js.org/) (`api.min.js`, `useragent.min.js`, `toast.min.js`) dimuat langsung via ES module CDN untuk mengambil metadata rilis GitHub terbaru, mendeteksi target OS pengguna, dan menampilkan toast konfirmasi.
- **Animasi & Interaksi:** `gsap`, `motion`, `animejs`, dan `@react-spring/web` dengan dukungan penuh `prefers-reduced-motion`.
- **Skrip Installer:** `install.sh` (macOS/Linux) dan `install.ps1` (Windows PowerShell) ikut tersalin ke hasil build (`dist/`) melalui `public/`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Lisensi & Kontribusi

Dilisensikan di bawah **GNU General Public License v3.0 (GPL-3.0)**, ekosistem Lontar v4.1.
Bagian dari Proyek 2 D4 Teknik Informatika, Universitas Logistik dan Bisnis Internasional (ULBI), Bandung.
Pengembang: **Ahmad Zakky Nurfauzan** (NPM: **714250028**) & **Izat Ibrahimovic Irawan** (NPM: **714250024**).

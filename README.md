# 🌄 Bromo Hillside — Website Wisata Bromo

Landing page promosi wisata Bromo (single-page, app-style) dengan **HTML + CSS + JS statis** tanpa build tools. Responsif: **top nav di desktop**, **bottom tab bar di mobile**.

## 📁 Struktur

```
bromo-hillside/
├── index.html            # App shell: 5 view + header, footer, lightbox
├── css/
│   ├── base.css          # Reset, variabel, tipografi, header, tab bar
│   └── components.css    # Hero, paket, produk, galeri, kontak, footer, lightbox
├── js/
│   ├── data.js           # Data paket, produk, ulasan, nomor WhatsApp (EDIT DI SINI)
│   ├── app.js            # Render paket/produk, slider, testimoni, navigasi, link WA
│   └── gallery.js        # Lightbox galeri + navigasi keyboard + focus management
├── assets/img/           # Foto responsif AVIF/WebP/JPG dan logo WebP
└── README.md
```

## ▶️ Cara Membuka

Cukup **buka `index.html`** di browser (double-click). Tidak perlu server/build.

> Tips: untuk hasil terbaik, jalankan lewat local server, misalnya:
> `python -m http.server` lalu buka `http://localhost:8000`.

## ⚙️ Kustomisasi

### 1. Nomor WhatsApp
Buka **`js/data.js`**, ubah:

```js
const WA_NUMBER = "628113038084"; // Reservasi Adm 1 (tanpa +, tanpa spasi)
```

Nomor admin lain (dari bio IG resmi): `0811 3617 700`, `0811 3617 003`.

### 2. Paket tiket
Masih di **`js/data.js`**, edit array `PAKET` (nama, kategori, harga, badge, fasilitas, foto). Saat ini berisi 6 paket: **Diamond, Sunrise, Happy Coffee, Platinum, Coffee Break, Silver**.

### 3. Katalog produk
Edit array `PRODUK` di **`js/data.js`**. Kategori yang tersedia:

- **Kuliner & BBQ** — Steamboat (4 orang), BBQ Bromo Hillside (6 orang)
- **Honeymoon Package** — Basic, Complete (weekdays only)
- **Bromo Private Trip** — Sunrise, Panoramic (per Jeep)
- **Bromo Trekking** — Basic, Complete (per package)
- **Bromo Hillside Village** — 9 tipe dengan harga weekday/weekend
- **Menu Buffet** — Platinum, Savanna Hillside, Harsa Widodaren

### 4. Ulasan Google Maps
Edit array `ULASAN_GOOGLE` di **`js/data.js`**. Setiap ulasan berisi `inisial`, `nama`, `waktu`, `rating`, dan `pesan`.

### 5. Foto
Foto memakai `<picture>` responsif:

- Format berurutan: **AVIF → WebP → JPG**
- `srcset` + `sizes` menyesuaikan lebar layar
- Dimensi intrinsik `width`/`height` mencegah layout shift
- `loading="lazy"` + `decoding="async"` untuk gambar non-hero
- Alt deskriptif pada semua gambar konten

Logo memakai **WebP**: `assets/img/logo.webp` (logo lengkap) dan `assets/img/logo-mark.webp` (mark header/footer). File sumber asli tidak diubah.

## ✨ Fitur

- 5 halaman SPA tanpa reload: **Beranda, Paket, Produk, Galeri, Kontak**
- **Header transparan** di atas hero, solid saat scroll / pindah view
- **Hero slider** 5 slide dengan panah, dots, auto-play 6 detik, dan dukungan `prefers-reduced-motion`
- **6 highlight card** dan section **Selamat Datang di BROMO HILLSIDE**
- **6 kartu paket tiket** dengan foto, harga, fasilitas, dan tombol pesan WhatsApp
- **Katalog produk** berkategori dari data katalog WhatsApp
- **View 360°** dengan foto tiny planet dan bingkai organik
- **Testimoni** 6 ulasan Google Maps: rating bar, dots, panah, progress 6 detik, dan banner survei
- **Galeri** 11 foto dengan lightbox: klik, panah, Esc, klik backdrop, dan focus management
- **Kontak** berisi card informasi, tombol Google Maps, dan peta embed
- **Footer** solid dengan identitas brand, alamat, kontak, sosial media, dan koordinat
- Fully responsive (mobile / tablet / desktop)

## 📊 Sumber Data

Konten produk (paket tiket, fasilitas, penginapan, aktivitas) dirangkum dari:

- Artikel Inspire Travel — *Bromo Hillside Daya Tarik, Rute Lokasi, Tips, Fasilitas, dan Biaya* (13 September 2025)
- Bio Instagram resmi [@bromo.hillside](https://www.instagram.com/bromo.hillside/)
- Ulasan Google Maps Bromo Hillside

> ⚠️ **Harga, jam buka, dan fasilitas dapat berubah.** Verifikasi ulang ke pengelola sebelum dipakai resmi.

## 📝 Catatan

- Ganti placeholder **email** (`halo@bromohillside.example`) dan **URL survei** (`https://forms.example.com/survei-bromo-hillside`) setelah data resmi tersedia.
- Setelah mengubah CSS/JS, perbarui query `?v=` di `index.html` agar browser memuat versi terbaru (atau tekan `Ctrl+F5`).

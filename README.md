# Dicoding Story

Submission kelas Belajar Pengembangan Web Intermediate (219). Aplikasi SPA untuk berbagi cerita beserta lokasi pada peta, memakai Story API Dicoding.

## Menjalankan

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Akun

Daftar akun baru lewat halaman `#/register`, lalu masuk di `#/login`. Token disimpan di localStorage.

## Pemenuhan kriteria submission

1. **SPA dan transisi halaman (Advance)**
   - Hash routing (`#/`, `#/add`, `#/about`, `#/login`, `#/register`) tanpa reload.
   - `document.startViewTransition()` plus animasi custom `::view-transition-old/new(root)` di `src/styles/styles.css`.
   - Arsitektur MVP: `data/api.js` (model), `pages/*` (view), `pages/app.js` (presenter).
   - Halaman autentikasi terpisah dari homepage yang menampilkan data API.

2. **Data dan marker pada peta (Advance)**
   - Daftar cerita dari `GET /stories`: gambar, nama, deskripsi, tanggal.
   - Marker dan popup Leaflet untuk setiap cerita.
   - Sinkronisasi list dan peta: klik kartu memfokuskan peta dan membuka popup, klik marker menyorot kartu. Ada juga pencarian cerita.
   - Layer control dengan 2 tile layer: OpenStreetMap dan CartoDB Voyager.

3. **Fitur tambah data (Advance)**
   - Form deskripsi, unggah foto, kamera langsung (media stream, dimatikan setelah dipakai atau saat pindah halaman), dan pemilihan lat/lon lewat klik peta.
   - Pengiriman `POST /stories` dengan `FormData` via Fetch API.
   - Validasi input dan pesan error/sukses.

4. **Aksesibilitas (Advance)**
   - Alt text pada gambar, elemen semantik (`header`, `nav`, `main`, `section`, `footer`), label pada semua input.
   - Responsif pada 375px, 768px, 1024px tanpa elemen bertumpuk.
   - Skip to content dan seluruh kontrol dapat dioperasikan dengan keyboard.

## Catatan API key

Tidak diperlukan API key peta: tile OpenStreetMap dan CartoDB Voyager gratis tanpa key, sehingga `STUDENT.txt` diisi keterangan.

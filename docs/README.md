# Dicoding Story - Proyek Kedua Kelas 219

Aplikasi PWA berbagi cerita dengan peta, penyimpanan offline, dan push notification.

- Nama: Rafid Al Khairy
- Repo: https://github.com/Rothiii/dicoding-story-pwa
- URL deployment: https://rothiii.github.io/dicoding-story-pwa/

## Cara menjalankan

```bash
npm install
npm run dev      # server lokal
npm run build    # build produksi ke dist/
npm run deploy   # publish dist/ ke branch gh-pages
```

## Pemenuhan rubrik

1. Struktur MVP: `pages/` hanya view, logika data di `data/api.js` dan `data/db.js`. Tidak ada manipulasi DOM di lapisan data.
2. Layer control: dua tile layer (OpenStreetMap, CartoDB Voyager) lewat `L.control.layers`, dipakai di beranda, halaman tambah, dan detail.
3. Status login: tombol Masuk/Daftar disembunyikan, tombol Keluar dan Aktifkan Notifikasi muncul setelah login (`syncAuthUi` di `src/scripts/index.js`).
4. Loading indicator: overlay `#global-loader` saat login, daftar, dan kirim cerita.
5. Pesan error: teks `role="alert"` per form untuk validasi, kegagalan jaringan, dan error API.
6. Warna dan ikon: palet biru navy konsisten lewat CSS variable, ikon PWA dan marker peta.

## Fitur PWA

- Manifest lengkap: ikon 192/512/maskable, dua screenshot, shortcut Tambah Cerita dan Cerita Tersimpan.
- Service worker (`src/scripts/sw.js`): precache app shell, stale-while-revalidate untuk API, cache tile peta, fallback navigasi offline.
- Push notification: tombol Aktifkan Notifikasi mendaftar ke `pushManager` memakai VAPID key Dicoding, service worker menangani event `push` dan `notificationclick`.
- IndexedDB (`src/scripts/data/db.js`): store `saved` untuk cerita tersimpan dan `pending` untuk antrean cerita yang dibuat saat offline, disinkronkan otomatis saat online.

## Pengujian manual

1. Buka aplikasi, login, pastikan menu berubah jadi Keluar.
2. Tambah cerita saat offline (DevTools Network: Offline), cek muncul di halaman Tersimpan.
3. Aktifkan jaringan, buka halaman Tersimpan, klik Sinkronkan sekarang.
4. Simpan cerita dari halaman detail, matikan jaringan, buka lagi halaman Tersimpan.
5. Jalankan Lighthouse, cek kategori PWA installable dan service worker aktif.

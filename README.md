# Portofolio Mipho Project

Website portofolio M. Ilham Ramadhan (Mipho). Cukup klik dua kali `index.html` untuk membukanya di browser.

## Ganti isi
Semua teks, daftar video, foto, pengalaman, dan kontak ada di **`assets/data.js`**.
- Username TikTok: isi `tiktok: ""` di bagian `KONTAK` (tanpa @).
- Nomor WA, email, Instagram juga di `KONTAK`.
- Tambah video: taruh file `.mp4` di `media/video/` dan gambar `.jpg` dengan nama sama di `media/poster/`, lalu tambah satu baris di `VIDEO`.

## Bikin ulang media dari file asli
`tools/build_media.py` mengompres video/foto dari folder asli (D:\.Zona Creativitas dan E:\Tiktok STD), `tools/build_showreel.py` merakit showreel 45 detik.
```
python -m pip install imageio-ffmpeg Pillow
python tools/build_media.py
python tools/build_showreel.py
```

## Struktur
- `index.html` halaman utama
- `assets/` CSS, JS, dan data
- `media/video` 43 video versi web (720p), `media/poster` thumbnail, `media/foto` foto, `media/produk` cover produk digital

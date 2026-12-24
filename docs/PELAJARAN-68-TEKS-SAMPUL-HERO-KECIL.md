# Pelajaran 68 — Teks Sampul Hero Diperkecil

Masalah dari tangkapan layar Rino: judul sampul dekoratif beranda terlalu besar sehingga keluar dari kartu buku, terutama “Frankenstein”, “Pembelaan Sokrates”, dan “Al-Arba‘in an-Nawawiyah”.

Perbaikan hanya pada `assets/styles.css` dan kunci validator:

- Judul sampul hero turun dari `2rem` menjadi `clamp(1.02rem, 3vw, 1.38rem)`; pada layar ≤560px menjadi `clamp(.92rem, 4.4vw, 1.08rem)`.
- Nama pengarang dan kategori ikut diperkecil responsif dengan `clamp()`, jarak huruf pengarang dipersempit.
- Lebar kartu memakai `min(220px, 44vw)` dan padding responsif; di HP `min(170px, 46vw)`.
- Semua teks sampul dibatasi `max-width:100%`, `overflow-wrap:anywhere`, dan `hyphens:auto`, sehingga tidak keluar kartu.
- Validator mengunci ukuran judul responsif dan wrap/hyphen, serta menolak kembali ke judul `2rem`.

Uji harness metrik font serif yang lebih lebar dari Georgia (DejaVu Serif Bold) pada lebar desktop 1280, tablet 768, HP 390, dan HP 320: “Pembelaan”, “Al-Arba‘in”, “an-Nawawiyah”, dan “Frankenstein” semuanya muat dalam lebar isi kartu.

Generator, validator, dan build-check lulus; katalog dan reader tidak berubah.

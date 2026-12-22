# Pustaka Klasik Terbuka

Perpustakaan terbuka berbahasa Indonesia untuk pembaca muda, dengan dua koleksi:

1. **Klasik Dunia** — filsafat, sastra, dan pemikiran dari sumber domain publik seperti Project Gutenberg.
2. **Khazanah Islam** — matn dan kitab pilihan yang dirujuk dari perpustakaan digital seperti Maktabah Syamilah, kemudian diterjemahkan dan diaudit edisi serta haknya.

> Status: fondasi awal. Nama masih nama kerja. Katalog saat ini adalah kurasi awal; status tiap judul dinyatakan pada kartu buku.

## Prinsip

- Gratis dibaca dan mudah diakses dari mana pun.
- Teks asli dapat diperiksa berdampingan dengan terjemahan.
- Setiap judul mencatat sumber edisi, status hak, penerjemah/penyunting, dan tingkat peninjauan.
- Kontributor bekerja melalui draf; editor memeriksa; admin menerbitkan.
- Data disimpan terbuka dalam Git agar dapat dicadangkan, diekspor, dan diselamatkan.
- Tidak menyalin basis data pihak lain membabi buta; hak pengarang, muhaqqiq, penerbit, dan penerjemah perantara diperiksa per judul.

## Struktur

```text
.
├── index.html              # halaman utama GitHub Pages
├── assets/
│   ├── styles.css
│   └── app.js
├── data/
│   └── books.json          # katalog terstruktur untuk pengembangan berikutnya
├── content/
│   └── README.md           # standar penyimpanan bab dan paragraf
└── docs/
    ├── PANDUAN-GITHUB.md
    ├── ROADMAP.md
    └── STANDAR-KONTEN.md
```

## Menjalankan secara lokal

Buka `index.html` di browser, atau jalankan server statis sederhana dari folder ini.

## Publikasi

Situs diterbitkan dengan GitHub Pages dari branch `main`, folder root `/`.
Lihat `docs/PANDUAN-GITHUB.md`.

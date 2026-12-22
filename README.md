# Pustaka Klasik Terbuka

Perpustakaan terbuka berbahasa Indonesia untuk pembaca muda, dengan dua koleksi:

1. **Klasik Dunia** — filsafat, sastra, dan pemikiran dari sumber domain publik seperti Project Gutenberg.
2. **Khazanah Islam** — matn dan kitab pilihan yang dirujuk dari perpustakaan digital seperti Maktabah Syamilah, kemudian diterjemahkan dan diaudit edisi serta haknya.

> Status: fondasi dan GitHub Pages sudah hidup di <https://rino212.github.io/pustaka-klasik-terbuka/>. Nama masih nama kerja. Bab 1 editorial *Pembelaan Sokrates* sudah hidup di <https://rino212.github.io/pustaka-klasik-terbuka/baca/apology-bab-1.html> dan Hadis 1 *Al-Arba‘in an-Nawawiyah* tentang niat sudah hidup di <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-hadis-01.html>. Bab 2 *Pembelaan Sokrates*, daftar isi buku, dan pola catatan bacaan terlipat sudah siap dalam paket Pelajaran 03 untuk diunggah; sebelum unggahan itu dilakukan, Bab 2 belum diklaim sudah hidup di GitHub.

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
├── baca/
│   ├── apology.html        # daftar isi Pembelaan Sokrates
│   ├── apology-bab-1.html  # halaman pembaca Bab 1 Apology
│   ├── apology-bab-2.html  # halaman pembaca Bab 2 Apology
│   └── arbain-hadis-01.html # halaman pembaca Hadis 1 Al-Arba‘in
├── assets/
│   ├── fonts/              # font Arab lokal Scheherazade New
│   ├── styles.css
│   └── app.js
├── data/
│   └── books.json          # katalog terstruktur untuk pengembangan berikutnya
├── content/
│   ├── README.md           # standar penyimpanan bab dan paragraf
│   ├── klasik-dunia/
│   │   └── apology-plato/
│   │       ├── book.json
│   │       ├── bab-01.json
│   │       └── bab-02.json
│   └── khazanah-islam/
│       └── arbain-nawawiyah/
│           ├── book.json
│           └── hadis-01.json
└── docs/
    ├── PANDUAN-GITHUB.md
    ├── PELAJARAN-01-APOLOGY.md
    ├── PELAJARAN-02-ARBAIN-HADIS-01.md
    ├── PELAJARAN-03-APOLOGY-BAB-2.md
    ├── ROADMAP.md
    ├── STANDAR-KONTEN.md
    └── STANDAR-TAMPILAN-BACA.md
```

## Menjalankan secara lokal

Buka `index.html` di browser, atau jalankan server statis sederhana dari folder ini.

## Publikasi

Situs diterbitkan dengan GitHub Pages dari branch `main`, folder root `/`:
<https://rino212.github.io/pustaka-klasik-terbuka/>

Panduan fondasi ada di `docs/PANDUAN-GITHUB.md`. Panduan mengunggah bacaan pertama ada di `docs/PELAJARAN-01-APOLOGY.md`, bacaan Khazanah Islam pertama di `docs/PELAJARAN-02-ARBAIN-HADIS-01.md`, dan Bab 2 *Apology* beserta pola catatan terlipat di `docs/PELAJARAN-03-APOLOGY-BAB-2.md`. Standar tampilan baca ada di `docs/STANDAR-TAMPILAN-BACA.md`: isi utama terbuka, bagian pendukung tertutup sebagai penanda ringkas.

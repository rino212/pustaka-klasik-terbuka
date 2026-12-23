# Pustaka Klasik Terbuka

Perpustakaan terbuka berbahasa Indonesia untuk pembaca muda, dengan dua koleksi:

1. **Klasik Dunia** — filsafat, sastra, dan pemikiran dari sumber domain publik seperti Project Gutenberg.
2. **Khazanah Islam** — matn dan kitab pilihan yang dirujuk dari perpustakaan digital seperti Maktabah Syamilah, kemudian diterjemahkan dan diaudit edisi serta haknya.

> Status: fondasi dan GitHub Pages hidup di <https://rino212.github.io/pustaka-klasik-terbuka/>. Nama masih nama kerja. Bab 1–10 editorial *Pembelaan Sokrates* (selesai), Bab 1–5 *Kriton* (selesai), Bab 1–10 *Phaidon* (selesai), Hadis 1–42 *Al-Arba‘in an-Nawawiyah* (selesai), dan Muqaddimah serta Fasal 1–13 *Ta‘lim al-Muta‘allim* (selesai), dan Muqaddimah serta Tiga Landasan *Tsalatsat al-Ushul wa Adillatuha* (selesai) dengan syarah mendalam, Bab 1–5 *Euthyphro* Plato (selesai), Bab 1–3 *Ion* Plato (selesai), Bab 1–4 *Lakhes* Plato (selesai), Bab 1–5 *Kharmides* Plato (selesai), Bab 1–6 *Lysis* Plato (selesai), Bab 1–4 *Hippias Minor* Plato (selesai), Bab 1–6 *Hippias Mayor* Plato (selesai; terjemahan George Burges; Jowett tidak menerjemahkannya), Bab 1–4 *Ketidakpatuhan Sipil* Henry David Thoreau (selesai), Bab 1–16 dan Epilog *Mesin Waktu* H. G. Wells (selesai), Buku I–XII *Renungan* Marcus Aurelius (selesai), Surat 1–4 dan Bab 1–16 *Frankenstein* Mary Shelley edisi 1831, Hikmah 1–264, Risalah 265–267, dan Munajat 268–270 *Al-Hikam* Ibnu Atha'illah (selesai), Muqaddimah dan Bab 1–43 *Bidayatul Hidayah* Imam al-Ghazali (selesai sampai salam penutup penulis), dan Muqaddimah serta Khathirah 1–373 *Shaid al-Khatir* Ibnu al-Jauzi (selesai; lampiran *Laftat al-Kabad* tidak dicampur) dengan syarah mendalam sudah disiapkan; bacaan hidup setelah paketnya diunggah dengan tampilan baca “seperti buku”. Fondasi admin/editor (sumber kebenaran `content/`, generator, validator, panel Decap CMS, OAuth Worker, aturan persetujuan) disiapkan dalam paket Pelajaran 05; login editor aktif setelah Rino mengonfigurasi OAuth Worker sesuai `docs/PANDUAN-ADMIN-EDITOR.md`.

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
│   ├── apology-bab-3.html  # halaman pembaca Bab 3 Apology
│   ├── apology-bab-4.html  # halaman pembaca Bab 4 Apology
│   ├── apology-bab-5.html # halaman pembaca Bab 5 Apology
│   ├── apology-bab-6.html # halaman pembaca Bab 6 Apology
│   ├── apology-bab-7.html # halaman pembaca Bab 7 Apology
│   ├── apology-bab-8.html # halaman pembaca Bab 8 Apology
│   ├── apology-bab-9.html # halaman pembaca Bab 9 Apology
│   ├── apology-bab-10.html # halaman pembaca Bab 10 Apology (terakhir)
│   ├── crito.html            # daftar isi Kriton
│   ├── crito-bab-1.html      # halaman pembaca Bab 1 Kriton
│   ├── crito-bab-2.html      # halaman pembaca Bab 2 Kriton
│   ├── crito-bab-3.html      # halaman pembaca Bab 3 Kriton
│   ├── crito-bab-4.html      # halaman pembaca Bab 4 Kriton
│   ├── crito-bab-5.html      # halaman pembaca Bab 5 Kriton (penutup)
│   ├── arbain-nawawiyah.html # daftar isi Al-Arba‘in an-Nawawiyah
│   ├── arbain-hadis-01.html # halaman pembaca Hadis 1 Al-Arba‘in
│   ├── arbain-hadis-02.html # halaman pembaca Hadis 2 Al-Arba‘in
│   ├── arbain-hadis-03.html # halaman pembaca Hadis 3 Al-Arba‘in
│   ├── arbain-hadis-04.html # halaman pembaca Hadis 4 Al-Arba‘in
│   ├── arbain-hadis-05.html # halaman pembaca Hadis 5 Al-Arba‘in
│   ├── arbain-hadis-06.html # halaman pembaca Hadis 6 Al-Arba‘in
│   ├── arbain-hadis-07.html # halaman pembaca Hadis 7 Al-Arba‘in
│   ├── arbain-hadis-08.html # halaman pembaca Hadis 8 Al-Arba‘in
│   ├── arbain-hadis-09.html # halaman pembaca Hadis 9 Al-Arba‘in
│   ├── arbain-hadis-10.html # halaman pembaca Hadis 10 Al-Arba‘in
│   ├── arbain-hadis-11.html # halaman pembaca Hadis 11 Al-Arba‘in
│   ├── arbain-hadis-12.html # halaman pembaca Hadis 12 Al-Arba‘in
│   ├── arbain-hadis-13.html # halaman pembaca Hadis 13 Al-Arba‘in
│   ├── arbain-hadis-14.html # halaman pembaca Hadis 14 Al-Arba‘in
│   ├── arbain-hadis-15.html # halaman pembaca Hadis 15 Al-Arba‘in
│   ├── arbain-hadis-16.html # halaman pembaca Hadis 16 Al-Arba‘in
│   ├── arbain-hadis-17.html # halaman pembaca Hadis 17 Al-Arba‘in
│   ├── arbain-hadis-18.html # halaman pembaca Hadis 18 Al-Arba‘in
│   ├── arbain-hadis-19.html # halaman pembaca Hadis 19 Al-Arba‘in
│   └── arbain-hadis-20.html # halaman pembaca Hadis 20 Al-Arba‘in
├── assets/
│   ├── fonts/              # font Arab lokal Scheherazade New
│   ├── styles.css
│   ├── reader.css          # tampilan baca seperti buku
│   ├── reader.js           # panel ikon pembaca
│   └── app.js
├── data/
│   └── books.json          # katalog terstruktur untuk pengembangan berikutnya
├── content/
│   ├── README.md           # standar penyimpanan bab dan paragraf
│   ├── klasik-dunia/
│   │   └── apology-plato/
│   │       ├── book.json
│   │       ├── bab-01.json
│   │       ├── bab-02.json
│   │       ├── bab-03.json
│   │       └── bab-04.json
│   └── khazanah-islam/
│       └── arbain-nawawiyah/
│           ├── book.json
│           └── hadis-01.json (penunjuk lama; sumber kebenaran di khazanah-islam/books/ dan khazanah-islam/hadith/)
└── docs/
    ├── PANDUAN-GITHUB.md
    ├── PELAJARAN-01-APOLOGY.md
    ├── PELAJARAN-02-ARBAIN-HADIS-01.md
    ├── PELAJARAN-03-APOLOGY-BAB-2.md
    ├── PELAJARAN-04-APOLOGY-BAB-3.md
    ├── PELAJARAN-06-APOLOGY-BAB-4.md
    ├── ROADMAP.md
    ├── STANDAR-KONTEN.md
    └── STANDAR-TAMPILAN-BACA.md
```

## Menjalankan secara lokal

Buka `index.html` di browser, atau jalankan server statis sederhana dari folder ini.

## Publikasi

Situs diterbitkan dengan GitHub Pages dari branch `main`, folder root `/`:
<https://rino212.github.io/pustaka-klasik-terbuka/>

> Status: fondasi dan GitHub Pages hidup di <https://rino212.github.io/pustaka-klasik-terbuka/>. Nama masih nama kerja. Bab 1–10 editorial *Pembelaan Sokrates* (selesai), Bab 1–5 *Kriton* (selesai), Bab 1–10 *Phaidon* (selesai), Hadis 1–42 *Al-Arba‘in an-Nawawiyah* (selesai), dan Muqaddimah serta Fasal 1–13 *Ta‘lim al-Muta‘allim* (selesai), dan Muqaddimah serta Tiga Landasan *Tsalatsat al-Ushul wa Adillatuha* (selesai) dengan syarah mendalam, Bab 1–5 *Euthyphro* Plato (selesai), Bab 1–3 *Ion* Plato (selesai), Bab 1–4 *Lakhes* Plato (selesai), Bab 1–5 *Kharmides* Plato (selesai), Bab 1–6 *Lysis* Plato (selesai), Bab 1–4 *Hippias Minor* Plato (selesai), Bab 1–6 *Hippias Mayor* Plato (selesai; terjemahan George Burges; Jowett tidak menerjemahkannya), Bab 1–4 *Ketidakpatuhan Sipil* Henry David Thoreau (selesai), Bab 1–16 dan Epilog *Mesin Waktu* H. G. Wells (selesai), Buku I–XII *Renungan* Marcus Aurelius (selesai), Surat 1–4 dan Bab 1–16 *Frankenstein* Mary Shelley edisi 1831, Hikmah 1–264, Risalah 265–267, dan Munajat 268–270 *Al-Hikam* Ibnu Atha'illah (selesai), Muqaddimah dan Bab 1–43 *Bidayatul Hidayah* Imam al-Ghazali (selesai sampai salam penutup penulis), dan Muqaddimah serta Khathirah 1–373 *Shaid al-Khatir* Ibnu al-Jauzi (selesai; lampiran *Laftat al-Kabad* tidak dicampur) dengan syarah mendalam sudah disiapkan; bacaan hidup setelah paketnya diunggah dengan tampilan baca “seperti buku”. Fondasi admin/editor (sumber kebenaran `content/`, generator, validator, panel Decap CMS, OAuth Worker, aturan persetujuan) disiapkan dalam paket Pelajaran 05; login editor aktif setelah Rino mengonfigurasi OAuth Worker sesuai `docs/PANDUAN-ADMIN-EDITOR.md`.

# Pustaka Klasik Terbuka

Perpustakaan terbuka berbahasa Indonesia untuk pembaca muda, dengan dua koleksi:

1. **Klasik Dunia** — filsafat, sastra, dan pemikiran dari sumber domain publik seperti Project Gutenberg.
2. **Khazanah Islam** — matn dan kitab pilihan yang dirujuk dari perpustakaan digital seperti Maktabah Syamilah, kemudian diterjemahkan dan diaudit edisi serta haknya.

> Status: fondasi dan GitHub Pages hidup di <https://rino212.github.io/pustaka-klasik-terbuka/>. Nama masih nama kerja. Bab 1–10 editorial *Pembelaan Sokrates* (selesai), Bab 1–5 *Kriton* (selesai), Bab 1–10 *Phaidon* (selesai), Hadis 1–42 *Al-Arba‘in an-Nawawiyah* (selesai), dan Muqaddimah serta Fasal 1–13 *Ta‘lim al-Muta‘allim* (selesai), dan Muqaddimah serta Tiga Landasan *Tsalatsat al-Ushul wa Adillatuha* (selesai) dengan syarah mendalam, Bab 1–5 *Euthyphro* Plato (selesai), Bab 1–3 *Ion* Plato (selesai), Bab 1–4 *Lakhes* Plato (selesai), Bab 1–5 *Kharmides* Plato (selesai), Bab 1–6 *Lysis* Plato (selesai), Bab 1–4 *Hippias Minor* Plato (selesai), Bab 1–6 *Hippias Mayor* Plato (selesai; terjemahan George Burges; Jowett tidak menerjemahkannya), Bab 1–4 *Ketidakpatuhan Sipil* Henry David Thoreau (selesai), Bab 1–16 dan Epilog *Mesin Waktu* H. G. Wells (selesai), Buku I–XII *Renungan* Marcus Aurelius (selesai), Surat 1–4 dan Bab 1–8 *Frankenstein* Mary Shelley edisi 1831, Hikmah 1–75 *Al-Hikam* Ibnu Atha'illah, Muqaddimah dan Bab 1–43 *Bidayatul Hidayah* Imam al-Ghazali (selesai sampai salam penutup penulis), dan Muqaddimah serta Khathirah 1–373 *Shaid al-Khatir* Ibnu al-Jauzi (selesai; lampiran *Laftat al-Kabad* tidak dicampur) dengan syarah mendalam sudah disiapkan; bacaan hidup setelah paketnya diunggah dengan tampilan baca “seperti buku”. Fondasi admin/editor (sumber kebenaran `content/`, generator, validator, panel Decap CMS, OAuth Worker, aturan persetujuan) disiapkan dalam paket Pelajaran 05; login editor aktif setelah Rino mengonfigurasi OAuth Worker sesuai `docs/PANDUAN-ADMIN-EDITOR.md`.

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

Panduan fondasi ada di `docs/PANDUAN-GITHUB.md`, panduan admin/editor di `docs/PANDUAN-ADMIN-EDITOR.md`, dan langkah Pelajaran 05 di `docs/PELAJARAN-05-FONDASI-ADMIN.md`. Isi yang dapat diedit berada di `content/`; halaman dihasilkan dengan `node tools/build.mjs` dan diperiksa dengan `node tools/validate.mjs`. Panduan mengunggah bacaan pertama ada di `docs/PELAJARAN-01-APOLOGY.md`, bacaan Khazanah Islam pertama di `docs/PELAJARAN-02-ARBAIN-HADIS-01.md`, Bab 2 *Apology* di `docs/PELAJARAN-03-APOLOGY-BAB-2.md`, dan Bab 3 *Apology* beserta redesign tampilan baca di `docs/PELAJARAN-04-APOLOGY-BAB-3.md`, dan Bab 4 *Apology* di `docs/PELAJARAN-06-APOLOGY-BAB-4.md`, Bab 5 *Apology* di `docs/PELAJARAN-07-APOLOGY-BAB-5.md`, Bab 6 *Apology* di `docs/PELAJARAN-08-APOLOGY-BAB-6.md`, Bab 7 *Apology* di `docs/PELAJARAN-09-APOLOGY-BAB-7.md`, Bab 8 *Apology* beserta gabungan Hadis 3–5 di `docs/PELAJARAN-10-APOLOGY-BAB-8-DAN-ARBAIN-03-05.md`, Bab 9 *Apology* di `docs/PELAJARAN-11-APOLOGY-BAB-9.md`, dan Bab 10 terakhir *Apology* beserta gabungan Hadis 6–8 di `docs/PELAJARAN-12-APOLOGY-BAB-10-DAN-ARBAIN-06-08.md`, Hadis 9–11 di `docs/PELAJARAN-13-ARBAIN-09-11.md`, dan Bab 1 *Kriton* Plato di `docs/PELAJARAN-14-CRITO-BAB-1.md`, dan Bab 2 *Kriton* beserta gabungan Hadis 12–14 di `docs/PELAJARAN-15-CRITO-BAB-2-DAN-ARBAIN-12-14.md`, syarah mendalam Hadis 1–14 di `docs/PELAJARAN-16-ARBAIN-SYARAH-01-14.md`, dan Bab 3 *Kriton* beserta gabungan Hadis 15–20 di `docs/PELAJARAN-17-CRITO-BAB-3-DAN-ARBAIN-15-20.md`, dan Bab 4–5 penutup *Kriton* beserta gabungan Hadis 21–30 di `docs/PELAJARAN-18-CRITO-BAB-4-5-DAN-ARBAIN-21-30.md`, dan Bab 1–3 *Phaidon* beserta penyelesaian Hadis 31–42 di `docs/PELAJARAN-19-PHAEDO-BAB-1-2-DAN-ARBAIN-31-42-SELESAI.md`, Bab 3 *Phaidon* dan perbaikan tampilan di `docs/PELAJARAN-20-PHAEDO-BAB-3-DAN-PERBAIKAN-TAMPILAN.md`, dan Bab 4 *Phaidon* beserta Muqaddimah dan Fasal 1 *Ta‘lim al-Muta‘allim* di `docs/PELAJARAN-21-PHAEDO-BAB-4-DAN-TALIM-MUQADDIMAH-FASAL-01.md`. Bab 5–6 *Phaidon* beserta Fasal 2–5 *Ta‘lim al-Muta‘allim* di `docs/PELAJARAN-22-PHAEDO-BAB-5-6-DAN-TALIM-FASAL-02-05.md`. Paket Muqaddimah dan Fasal 1 *Ta‘lim al-Muta‘allim* beserta catatan auditnya ada di `docs/TALIM-MUQADDIMAH-FASAL-01.md`, Fasal 2–3 di `docs/TALIM-FASAL-02-03.md`, dan Fasal 4–5 di `docs/TALIM-FASAL-04-05.md`, Fasal 6–7 di `docs/TALIM-FASAL-06-07.md`, Fasal 8–10 di `docs/TALIM-FASAL-08-10.md`, dan Fasal 11–13 penutup di `docs/TALIM-FASAL-11-13.md`. Bab 7–9 *Phaidon* beserta penyelesaian Fasal 6–13 *Ta‘lim al-Muta‘allim* di `docs/PELAJARAN-23-PHAEDO-BAB-7-9-DAN-TALIM-FASAL-06-13-SELESAI.md`. Bab 10 penutup *Phaidon* beserta penyelesaian *Tsalatsat al-Ushul wa Adillatuha* di `docs/PELAJARAN-24-PHAEDO-BAB-10-DAN-TSALATSAT-AL-USHUL-SELESAI.md`; paket *Tsalatsat al-Ushul* beserta catatan auditnya ada di `docs/TSALATSAT-AL-USHUL.md`. Bab 1–2 *Euthyphro* beserta contoh pola Muqaddimah dan Khathirah 1–5 *Shaid al-Khatir* di `docs/PELAJARAN-25-EUTHYPHRO-BAB-1-2-DAN-SHAID-AL-KHATIR-01-05.md`; paket *Shaid al-Khatir* beserta catatan auditnya ada di `docs/SHAID-AL-KHATIR-MUQADDIMAH-01-05.md`, Khathirah 6–15 di `docs/SHAID-AL-KHATIR-KHATHIRAH-06-15.md`, dan Khathirah 16–25 di `docs/SHAID-AL-KHATIR-KHATHIRAH-16-25.md`. Bab 3–4 *Euthyphro* beserta Khathirah 6–25 *Shaid al-Khatir* di `docs/PELAJARAN-26-EUTHYPHRO-BAB-3-4-DAN-SHAID-AL-KHATIR-06-25.md`. Bab 5 penutup *Euthyphro* beserta Khathirah 26–45 *Shaid al-Khatir* di `docs/PELAJARAN-27-EUTHYPHRO-BAB-5-DAN-SHAID-AL-KHATIR-26-45.md`; catatan audit Khathirah 26–35 di `docs/SHAID-AL-KHATIR-KHATHIRAH-26-35.md` dan Khathirah 36–45 di `docs/SHAID-AL-KHATIR-KHATHIRAH-36-45.md`. Bab 1–2 *Ion* beserta Khathirah 46–65 *Shaid al-Khatir* di `docs/PELAJARAN-28-ION-BAB-1-2-DAN-SHAID-AL-KHATIR-46-65.md`; catatan audit Khathirah 46–55 di `docs/SHAID-AL-KHATIR-KHATHIRAH-46-55.md` dan Khathirah 56–65 di `docs/SHAID-AL-KHATIR-KHATHIRAH-56-65.md`. Bab 3 penutup *Ion*, Khathirah 66–85 *Shaid al-Khatir*, dan redesign kartu katalog ringkas satu panel di `docs/PELAJARAN-29-ION-BAB-3-DAN-SHAID-AL-KHATIR-66-85-KATALOG.md`; catatan audit Khathirah 66–75 di `docs/SHAID-AL-KHATIR-KHATHIRAH-66-75.md` dan Khathirah 76–85 di `docs/SHAID-AL-KHATIR-KHATHIRAH-76-85.md`. Paket Hadis 2 *Al-Arba‘in an-Nawawiyah* beserta catatan auditnya ada di `docs/ARBAIN-HADIS-02.md`, paket Hadis 3–5 di `docs/ARBAIN-HADIS-03-05.md`, dan paket Hadis 6–8 di `docs/ARBAIN-HADIS-06-08.md`, dan paket Hadis 9–11 di `docs/ARBAIN-HADIS-09-11.md`, dan paket Hadis 12–14 di `docs/ARBAIN-HADIS-12-14.md`, paket syarah mendalam Hadis 1–14 di `docs/ARBAIN-SYARAH-01-14.md`, dan paket Hadis 15–20 beserta catatan auditnya di `docs/ARBAIN-HADIS-15-20.md`, paket Hadis 21–25 di `docs/ARBAIN-HADIS-21-25.md`, paket Hadis 26–30 di `docs/ARBAIN-HADIS-26-30.md`, paket Hadis 31–35 di `docs/ARBAIN-HADIS-31-35.md`, paket Hadis 36–40 di `docs/ARBAIN-HADIS-36-40.md`, dan paket penutup Hadis 41–42 di `docs/ARBAIN-HADIS-41-42.md`. Bab 1–2 *Kharmides* beserta Khathirah 126–145 *Shaid al-Khatir* di `docs/PELAJARAN-32-KHARMIDES-BAB-1-2-DAN-SHAID-AL-KHATIR-126-145.md`; catatan audit Khathirah 126–135 di `docs/SHAID-AL-KHATIR-KHATHIRAH-126-135.md`, Khathirah 136–145 di `docs/SHAID-AL-KHATIR-KHATHIRAH-136-145.md`, Khathirah 146–155 di `docs/SHAID-AL-KHATIR-KHATHIRAH-146-155.md`, dan Khathirah 156–165 di `docs/SHAID-AL-KHATIR-KHATHIRAH-156-165.md`. Bab 1–2 *Hippias Minor* beserta Khathirah 196–205 *Shaid al-Khatir* di `docs/PELAJARAN-38-HIPPIAS-MINOR-BAB-1-2-DAN-SHAID-AL-KHATIR-196-205.md`; catatan audit Khathirah 196–205 di `docs/SHAID-AL-KHATIR-KHATHIRAH-196-205.md`. Bab 3–4 penutup *Hippias Minor* beserta Khathirah 206–215 *Shaid al-Khatir* di `docs/PELAJARAN-39-HIPPIAS-MINOR-BAB-3-4-DAN-SHAID-AL-KHATIR-206-215.md`; catatan audit Khathirah 206–215 di `docs/SHAID-AL-KHATIR-KHATHIRAH-206-215.md`. Bab 1–2 *Hippias Mayor* beserta Khathirah 216–225 *Shaid al-Khatir* di `docs/PELAJARAN-40-HIPPIAS-MAYOR-BAB-1-2-DAN-SHAID-AL-KHATIR-216-225.md`; catatan audit Khathirah 216–225 di `docs/SHAID-AL-KHATIR-KHATHIRAH-216-225.md`, dan Khathirah 226–235 di `docs/SHAID-AL-KHATIR-KHATHIRAH-226-235.md`. Bab 3–4 *Hippias Mayor* beserta Khathirah 226–235 *Shaid al-Khatir* di `docs/PELAJARAN-41-HIPPIAS-MAYOR-BAB-3-4-DAN-SHAID-226-235.md`. Bab 5–6 penutup *Hippias Mayor*, Khathirah 236–245 *Shaid al-Khatir*, dan subjudul kartu katalog format pengarang — judul asli di `docs/PELAJARAN-42-HIPPIAS-MAYOR-BAB-5-6-DAN-SHAID-236-245.md`; catatan audit Khathirah 236–245 di `docs/SHAID-AL-KHATIR-KHATHIRAH-236-245.md`. Bab 1–2 *Ketidakpatuhan Sipil* Thoreau beserta Khathirah 246–249 *Shaid al-Khatir* di `docs/PELAJARAN-43-THOREAU-BAB-1-2-DAN-SHAID-246-249.md`; catatan audit Khathirah 246–249 di `docs/SHAID-AL-KHATIR-KHATHIRAH-246-249.md`. Bab 3–4 penutup *Ketidakpatuhan Sipil* Thoreau beserta Khathirah 250–259 *Shaid al-Khatir* di `docs/PELAJARAN-44-THOREAU-BAB-3-4-DAN-SHAID-250-259.md`; catatan audit Khathirah 250–259 di `docs/SHAID-AL-KHATIR-KHATHIRAH-250-259.md`. Bab 1–2 *Mesin Waktu* Wells, Khathirah 260–269 *Shaid al-Khatir*, dan penghitung pengunjung kecil footer di `docs/PELAJARAN-45-WELLS-BAB-1-2-DAN-SHAID-260-269.md`; catatan audit Khathirah 260–269 di `docs/SHAID-AL-KHATIR-KHATHIRAH-260-269.md`. Buku III–V *Renungan* Marcus Aurelius beserta Khathirah 350–373 penutup *Shaid al-Khatir* di `docs/PELAJARAN-50-MARCUS-BUKU-3-5-DAN-SHAID-350-373-SELESAI.md`; catatan audit Khathirah 350–373 di `docs/SHAID-AL-KHATIR-KHATHIRAH-350-373.md`. Buku VI–VII *Renungan* Marcus Aurelius beserta contoh pola Muqaddimah dan Bab 1–5 *Bidayatul Hidayah* Imam al-Ghazali di `docs/PELAJARAN-51-MARCUS-BUKU-6-7-DAN-BIDAYATUL-HIDAYAH-CONTOH-POLA.md`; catatan pola/audit *Bidayatul Hidayah* di `docs/BIDAYATUL-HIDAYAH-CONTOH-POLA.md`, `docs/BIDAYATUL-HIDAYAH-BAB-6-15.md`, `docs/BIDAYATUL-HIDAYAH-BAB-16-25.md`, `docs/BIDAYATUL-HIDAYAH-BAB-26-35.md`, dan `docs/BIDAYATUL-HIDAYAH-BAB-36-43.md` (kitab selesai). Buku VIII–X *Renungan* Marcus Aurelius beserta Bab 6–43 penutup *Bidayatul Hidayah* Imam al-Ghazali di `docs/PELAJARAN-52-MARCUS-BUKU-8-10-DAN-BIDAYAH-6-43-SELESAI.md`. Buku XI–XII penutup *Renungan* Marcus Aurelius, Surat 1–4 *Frankenstein* Mary Shelley, dan contoh pola Hikmah 1–5 *Al-Hikam* Ibnu Atha'illah di `docs/PELAJARAN-53-MARCUS-BUKU-11-12-FRANKENSTEIN-SURAT-1-4-AL-HIKAM-CONTOH.md`; catatan audit contoh pola *Al-Hikam* di `docs/AL-HIKAM-CONTOH-POLA-AUDIT.md`. Katalog populer 5 + 5, daftar semua judul 15 per halaman, Bab 1–4 *Frankenstein*, dan Hikmah 6–35 *Al-Hikam* di `docs/PELAJARAN-54-KATALOG-POPULER-DAN-DAFTAR-JUDUL.md`; catatan auditnya di `docs/FRANKENSTEIN-BAB-1-4-AUDIT.md` dan `docs/AL-HIKAM-HIKMAH-6-35-AUDIT.md`. Bab 5–8 *Frankenstein* beserta Hikmah 36–75 *Al-Hikam* di `docs/PELAJARAN-55-FRANKENSTEIN-BAB-5-8-DAN-AL-HIKAM-36-75.md`; catatan audit Hikmah 36–75 di `docs/AL-HIKAM-HIKMAH-36-75-AUDIT.md`. Standar tampilan baca ada di `docs/STANDAR-TAMPILAN-BACA.md`: seperti membaca buku; segala hal selain teks bacaan berada di balik ikon yang diketuk untuk membuka.

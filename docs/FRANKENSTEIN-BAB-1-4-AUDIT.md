# Catatan Audit — Frankenstein Bab 1–4 Terkoreksi

Tanggal: 24 Desember 2026. Hanya 4 JSON bab + catatan ini yang dibuat di
`workspace/projects/frankenstein14-bab-terkoreksi/`. Staging bersama
`workspace/projects/katalog-populer-staging/` tidak diubah; basis Surat 1–4 dan
buku `frankenstein-shelley` di sana hanya dibaca sebagai pola skema.

## Sumber dan verifikasi edisi

- Diunduh langsung: `https://www.gutenberg.org/cache/epub/42324/pg42324.txt`
  (465.869 byte, 8.020 baris).
- Berkas menyatakan: *Frankenstein; or, The modern Prometheus*, Mary
  Wollstonecraft Shelley, rilis 13 Maret 2013, pembaruan terakhir
  23 Oktober 2026, “Original publication: United Kingdom: H. Colburn and
  R. Bentley, 1831”.
- Halaman judul: “REVISED, CORRECTED, AND ILLUSTRATED WITH A NEW
  INTRODUCTION, BY THE AUTHOR … 1831”; catatan transkriptor: teks diproduksi
  dari cetak ulang foto edisi 1831; INTRODUCTION penulis 1831 ada sebelum
  Surat 1 dan tidak diterjemahkan sebagai isi bab.
- Batas: `CHAPTER I.` mulai tepat sesudah paragraf terakhir Surat 4
  (“…wrecked it--thus!”), dan `CHAPTER IV.` berakhir tepat sebelum
  `CHAPTER V.` (“It was on a dreary night of November…”). Tidak ada celah
  atau tumpang tindih dengan Surat 4 maupun Bab 5.

## Hasil

| Bab | number / page_slug | Paragraf | Kata Inggris | Kata Indonesia | Awal → akhir Inggris |
|---|---|---:|---:|---:|---|
| Bab 1: Keluarga Frankenstein dan Elizabeth | 1 / `frankenstein-bab-1` | 11 (FRA-1.01–1.11) | 1.766 | 1.498 | “I am by birth a Genevese…” → “…till death she was to be mine only.” |
| Bab 2: Agrippa, Batu Filsuf, dan Petir | 2 / `frankenstein-bab-2` | 16 (FRA-2.01–2.16) | 2.202 | 1.809 | “We were brought up together…” → “…utter and terrible destruction.” |
| Bab 3: Ingolstadt — Krempe dan Waldman | 3 / `frankenstein-bab-3` | 21 (FRA-3.01–3.21) | 2.672 | 2.110 | “When I had attained the age of seventeen…” → “Thus ended a day memorable to me: it decided my future destiny.” |
| Bab 4: Rahasia Kehidupan | 4 / `frankenstein-bab-4` | 14 (FRA-4.01–4.14) | 2.532 | 1.998 | “From this day natural philosophy…” → “…when my creation should be complete.” |
| **Total** | | **62** | **9.172** | **7.415** | |

Tiap JSON mengikuti skema Surat 1–4 persis (kunci sama urutannya):
`id`/`slug`/`page_slug` `frankenstein-bab-N`, `book_id` `frankenstein-shelley`,
`number` 1–4, intro, glosarium 6 istilah, catatan penerjemah 4, refleksi 4,
kolofon, label “Draf AI disunting Ren”
(`independent_human_editor_review: false`), dan lisensi terjemahan
“Menunggu keputusan proyek”.

## Keputusan paragraf

Berbeda dari Surat 1–4 yang memecah paragraf sangat panjang secara editorial,
Bab 1–4 mempertahankan paragraf narasi asli 1831 utuh satu-satu tanpa
pemecahan, supaya batas paragraf Inggris persis dan dapat diaudit langsung ke
berkas Gutenberg. Konsekuensinya beberapa paragraf panjang (terpanjang
FRA-4.03, 405 kata Inggris). Keputusan ini dinyatakan terbuka di
`division_note`, catatan penerjemah, dan kolofon tiap bab. Jika pola baca
proyek menghendaki pemecahan seperti surat, itu perubahan editorial terpisah
yang harus dinyatakan ulang, bukan dilakukan diam-diam.

## Kejanggalan sumber

1. **Keterangan ilustrasi Bab 3.** Di antara paragraf keberangkatan dan
   “We sat late” berkas Gutenberg memuat blok tersendiri:
   `[Illustration: _The day of my departure at length arrived._]`.
   Itu keterangan ilustrasi, bukan paragraf narasi Shelley. Ia dikeluarkan
   dari teks baca, sehingga Bab 3 berjumlah 21 paragraf narasi (bukan
   22 blok), dan pengeluaran ini dicatat di catatan penerjemah serta kolofon
   Bab 3. Ilustrasi berikutnya baru muncul di Bab 5, di luar cakupan ini.
2. **Ejaan lama dipertahankan apa adanya** dalam teks Inggris, antara lain
   `doating`, `every thing`, `tranquillity`, `developement`, `embued`,
   `enquiries`, `self taught`, `thunder-storm`, `stept`, `alchymists`,
   `enounced`, `yesternight`, `retrod`, `wrapt`, `hinderance`, `eye-balls`,
   `moralising`, serta ligatur `minutiæ` dan `Cæsar`. Ini ejaan edisi 1831
   sebagaimana ditranskripsikan Gutenberg, bukan salah ketik yang boleh
   dimodernkan diam-diam.
3. **Tanda baca zaman itu** dipertahankan: `--` untuk tanda pisah, titik koma
   beruntun, dan garis bawah penanda huruf miring Gutenberg
   (`_schiavi ognor frementi_`, `_campagne_`).
4. **Perbedaan sebutan profesor.** Krempe pertama diperkenalkan sebagai
   “Mr. Krempe”, sesudahnya “M. Krempe” dan “M. Waldman”; perbedaan itu ada
   di sumber dan dipertahankan, dijelaskan di catatan penerjemah Bab 3.
5. **Pengantar 1831** ada di berkas sumber sebelum Surat 1; tidak
   diterjemahkan sebagai isi Bab 1–4, hanya dicatat di kolofon, mengikuti
   keputusan yang sudah ada pada Surat 1–4.

## Pemeriksaan yang dijalankan

- Skrip validasi lokal: kunci JSON sama dengan Surat 4; `number`,
  `page_slug`, dan ID `FRA-N.01…` berurutan tanpa celah; teks Inggris tiap
  paragraf sama persis dengan paragraf sumber Gutenberg sesudah normalisasi
  spasi/baris (penggabungan baris bungkus saja); keterangan ilustrasi Bab 3
  satu-satunya blok yang dikeluarkan; semua terjemahan terisi; label kualitas
  dan lisensi sesuai.
- Tidak ada berkas di staging bersama yang ditulis, dan tidak ada katalog,
  metadata buku, atau halaman baca yang diubah dalam paket ini. Penggabungan
  ke buku (menambah 4 bab sesudah Surat 1–4, memperbarui status dan daftar
  isi) adalah langkah terpisah sesudah audit ini diterima; perlu diputuskan
  apakah `number` bab tetap 1–4 sebagaimana diminta di sini, mengingat
  Surat 1–4 juga memakai `number` 1–4 di staging — urutan tampil harus
  dipastikan tidak bertabrakan saat penggabungan.

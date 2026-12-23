# Marcus Aurelius — Renungan Buku VI–VII

Bahan integrasi kelanjutan Buku I–V: dua chapter JSON siap overlay, tanpa push/live dan tanpa mengubah katalog final di paket ini. Entri katalog dan `data/books.json` yang diperbarui ke “Buku I–VII dapat dibaca” disediakan di `metadata-entri.json` untuk diterapkan saat penggabungan; metadata buku di `content/klasik-dunia/books/meditations-marcus-aurelius.json` sudah memuat bab 1–7.

Basis skema: `marcus35-shaid350373-marcus` (chapter JSON Buku III–V, metadata buku, format `metadata-entri.json`); katalog dibaca dari `marcus35-shaid350373-staging` (`content/catalog.json`, `data/books.json`) tanpa diubah.

## Sumber dan hak

- Project Gutenberg eBook #15877, *Thoughts of Marcus Aurelius Antoninus*, pengarang Marcus Aurelius, penerjemah George Long; teks https://www.gutenberg.org/cache/epub/15877/pg15877.txt diunduh dan diperiksa untuk paket ini (rilis 22 Mei 2005, terakhir diperbarui 14 Desember 2020 menurut kepala teks; kredit Juliet Sutherland, Turgut Dincer, Leonard Johnson, dan Online Distributed Proofreading Team). Judul buku dalam teks adalah angka Romawi saja (“VI.” baris 3878, “VII.” baris 4332, “VIII.” baris 4933 pada teks unduhan).
- Marcus Aurelius wafat 180 M; George Long wafat 1879. Keduanya jauh lebih dari 70 tahun; teks domain publik di Amerika Serikat menurut kepala teks eBook.
- Pengantar, sketsa biografi, esai filsafat, dan catatan kaki Long tidak diterjemahkan sebagai isi. Penanda catatan kaki ([A], [B], …), tanda “+” teks rusak, dan ilustrasi Gutenberg dihilangkan dari teks baca dan dinyatakan dalam kolofon tiap buku.
- Terjemahan Indonesia dibuat dari teks Inggris Long, bukan langsung dari bahasa Yunani. Label kualitas: Draf AI disunting Ren, belum ditinjau editor manusia independen. Lisensi terjemahan: menunggu keputusan proyek.

## Isi

- **Buku VI: Jangan Menjadi Caesar** — §1–59 (MAR-6.01–MAR-6.59). 59 paragraf sejajar Inggris–Indonesia; Inggris 4.502 kata, Indonesia 3.785 kata.
- **Buku VII: Mata Air di Dalam** — §1–75 (MAR-7.01–MAR-7.75). 75 paragraf sejajar Inggris–Indonesia; Inggris 4.283 kata, Indonesia 3.569 kata.

- Penomoran paragraf asli Long dipertahankan satu-satu tanpa celah; §1 tiap buku yang tidak bernomor tercetak dalam teks Long diberi nomor §1 mengikuti urutannya. Paragraf panjang tidak dipecah secara editorial; jeda alinea asli di dalam § bernomor (Buku VII §50 dan §55) dipertahankan sebagai jeda di dalam paragraf yang sama, dan jeda baris sajak kutipan (Buku VII §40, §41, §43, §50, §51) dipertahankan.
- Tempat teks Long/Gutenberg yang rusak atau janggal dicatat jujur di catatan penerjemah: Buku VI §27 “strive After”, §41 “wilt not blame the gods” (terjemahan mengikuti maksud paragraf), §49 titik sebelum “I suppose”; Buku VII §31 pengulangan akhir, §39 serpihan sajak, §58 berakhir elipsis, dan catatan Long sendiri bahwa teks §24/§58 rusak, akhir §31 tidak dapat dipahami, §75 sulit dipahami.
- Istilah Stoik (logos, alam semesta, bagian/jiwa penguasa atau hegemonikon, daimon, hidup selaras dengan alam, pemeliharaan ilahi) ditambah istilah khas tiap buku dijelaskan dalam panel glosarium tertutup (10 istilah per buku); pengantar, catatan penerjemah, refleksi, dan kolofon juga di panel ikon tertutup.
- Pagar bacaan di pengantar dan kolofon: Stoikisme bukan pengganti bantuan kesehatan jiwa; pandangan kuno soal kematian, tubuh, nafsu, dan para dewa dicatat historis.

## Cara integrasi

1. Salin `content/klasik-dunia/chapters/meditations-bab-06.json` dan `meditations-bab-07.json` ke staging utama pada path yang sama.
2. Timpa `content/klasik-dunia/books/meditations-marcus-aurelius.json` dengan versi paket ini sesudah memeriksa diff terhadap basis terbaru (perubahan paralel jangan tertimpa).
3. Terapkan `catalog_entry` dan `data_books_entry` dari `metadata-entri.json` (status/deskripsi “Buku I–VII dapat dibaca”, minutes diusulkan 340).
4. Jalankan generator/validator proyek untuk halaman `baca/meditations-bab-6.html`, `baca/meditations-bab-7.html`, dan daftar isi.
5. Folder `sumber/` (teks Gutenberg unduhan, ekstraksi Inggris, daftar terjemahan Indonesia) adalah bahan audit dan tidak ikut di-overlay ke situs.

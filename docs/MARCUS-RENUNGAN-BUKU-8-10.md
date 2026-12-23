# Marcus Aurelius — Renungan Buku VIII–X

Kelanjutan Buku I–VII (basis commit f47aaeb: Marcus Buku I–VII, Bidayatul Hidayah Muqaddimah–Bab 5): tiga chapter JSON terintegrasi di staging `marcus810-staging` (salinan overlay-sim marcus67), tanpa push/live. Metadata buku, katalog, dan daftar isi diperbarui ke “Buku I–X dapat dibaca”; kartu katalog tetap “Marcus Aurelius — Meditations” dengan tombol “Baca”. Bidayatul Hidayah, Shaid al-Khatir, admin/Worker, footer, dan penghitung pengunjung tidak diubah.

## Sumber dan hak

- Project Gutenberg eBook #15877, *Thoughts of Marcus Aurelius Antoninus*, pengarang Marcus Aurelius, penerjemah George Long; teks https://www.gutenberg.org/cache/epub/15877/pg15877.txt (rilis 22 Mei 2005, terakhir diperbarui 14 Desember 2020 menurut kepala teks; kredit Juliet Sutherland, Turgut Dincer, Leonard Johnson, dan Online Distributed Proofreading Team). Judul buku dalam teks adalah angka Romawi saja (“VIII.” baris 4933, “IX.” baris 5419, “X.” baris 5865, “XI.” baris 6375 pada teks unduhan).
- Marcus Aurelius wafat 180 M; George Long wafat 1879. Keduanya jauh lebih dari 70 tahun; teks domain publik di Amerika Serikat menurut kepala teks eBook.
- Pengantar, sketsa biografi, esai filsafat, dan catatan kaki Long tidak diterjemahkan sebagai isi. Penanda catatan kaki ([A], [B], [C]), tanda “+” teks rusak, ilustrasi Gutenberg, dan lanjutan catatan kaki yang tercetak sebagai blok terpisah (sesudah Buku X §8 dan §23) dihilangkan dari teks baca dan dinyatakan dalam kolofon/catatan penerjemah tiap buku.
- Terjemahan Indonesia dibuat dari teks Inggris Long, bukan langsung dari bahasa Yunani. Label kualitas: Draf AI disunting Ren, belum ditinjau editor manusia independen. Lisensi terjemahan: menunggu keputusan proyek.

## Isi

- **Buku VIII: Ajarilah atau Tahanlah** — §1–61 (MAR-8.01–MAR-8.61). 61 paragraf sejajar Inggris–Indonesia; Inggris 4.482 kata, Indonesia 3.727 kata.
- **Buku IX: Satu Jiwa Berakal** — §1–42 (MAR-9.01–MAR-9.42). 42 paragraf sejajar; Inggris 4.210 kata, Indonesia 3.529 kata.
- **Buku X: Jadilah Demikian** — §1–38 (MAR-10.01–MAR-10.38). 38 paragraf sejajar; Inggris 4.499 kata, Indonesia 3.709 kata.

- Penomoran paragraf asli Long dipertahankan satu-satu tanpa celah; §1 tiap buku yang tidak bernomor tercetak diberi nomor §1 mengikuti urutannya. Paragraf panjang tidak dipecah; jeda alinea asli di dalam § bernomor (VIII §21, §22, §51; IX §28; X §13, §28) dipertahankan sebagai jeda di dalam paragraf yang sama, dan jeda baris sajak daun X §34 dipertahankan.
- Kejanggalan Long/Gutenberg dicatat jujur di catatan penerjemah, teks Inggris dipertahankan apa adanya: VIII §1 “shall seem”, §6 “take, them”, §45 “comformably”, catatan Long awal §35 rusak dan §57 etimologi buruk; IX §10 “But and if”, §34 “pool souls” dibaca poor souls, ilustrasi THE FORUM di antara §21–§22 dikeluarkan, catatan Long §28/§39 rusak; X §9 “Mimi” mungkin bacaan rusak, §23 sisipan “[The three last words are omitted in the translation.]”, §26 rujukan silang “(vii. 85)” mustahil (Buku VII hanya §1–75), catatan Long akhir §7 mungkin rusak.
- Istilah Stoik (logos, alam semesta, bagian/jiwa penguasa atau hegemonikon, daimon, hidup selaras dengan alam, pemeliharaan ilahi) ditambah istilah khas tiap buku dijelaskan dalam panel glosarium tertutup (10 istilah per buku); pengantar, catatan penerjemah, refleksi, dan kolofon juga di panel ikon tertutup.
- Pagar bacaan di pengantar dan kolofon: Stoikisme bukan pengganti bantuan kesehatan jiwa; pandangan kuno soal kematian, tubuh, nafsu, dan para dewa dicatat historis, termasuk seruan pergi dari hidup VIII §47, IX §3, dan X §8/§15.

## Verifikasi staging

`node tools/build.mjs`, `node tools/validate.mjs`, dan `node tools/build.mjs --check` dijalankan di staging; hasilnya dilaporkan pada laporan penggabungan. Belum di-push dan belum live; verifikasi live menunggu unggahan dan antrean malam.

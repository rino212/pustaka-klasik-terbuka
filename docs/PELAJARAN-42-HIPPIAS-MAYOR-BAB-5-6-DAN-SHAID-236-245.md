# Pelajaran 42 — Hippias Mayor Bab 5–6 (selesai), Shaid Khathirah 236–245, subjudul kartu pengarang — judul asli

Basis: commit `dc60e0c` (*Hippias Mayor* Bab 1–4, *Shaid al-Khatir* Muqaddimah dan
Khathirah 1–235). Delta ini direct-main satu Allow; verifikasi live menunggu antrean malam.

## Hippias Mayor selesai

- Bab 5 "Sifat Bersama yang Mustahil? Satu Orang, Dua Orang, Ganjil dan Genap",
  24 paragraf HMA-5.01–5.24, 1.462 kata Inggris / 1.252 kata Indonesia.
- Bab 6 "Kenikmatan Terbaik Pun Runtuh: Sulitlah yang Indah",
  21 paragraf HMA-6.01–6.21, 1.139 / 979 kata, sampai kalimat terakhir dialog
  "…difficult are the beautiful." Bab 7 tidak diperlukan; dialog tuntas 6 bab editorial.
- Sumber teks Inggris George Burges 1851 (*The Works of Plato* vol. 4), **bukan Jowett**:
  Jowett menolak keaslian dialog dan tidak menerjemahkannya; keaslian diperdebatkan,
  dicatat jujur di metadata dan kolofon. Peribahasa penutup memakai kata Burges persis,
  bukan rumusan populer "all that is beautiful is difficult".
- Buku ditandai selesai: status "Selesai — Bab 1–6 dapat dibaca", daftar isi tanpa
  penanda penyiapan. Klasik Dunia berikutnya pilihan Rino: Thoreau, *Ketidakpatuhan Sipil*.

## Shaid al-Khatir Khathirah 236–245

- Paket unit-baru-saja, label "Draf AI disunting Ren" dan ejaan as-Samahi benar, tetapi
  **tidak lolos apa adanya**: metadata paket meregresi 16 judul lama dan status, jadi
  hanya 10 unit baru yang diimpor selektif dan metadata dibangun ulang dari basis.
- Matn dan terjemahan kesepuluh unit ditulis ulang per frasa terhadap Syamilah
  `shamela.ws/book/12028/538`–`/558` (21 halaman dibuka langsung, cetak hlm. 335–348).
  Syarah 752–904 kata/unit.
- Koreksi terpenting: makna yang dibalik paket pada 237 dan 243 diluruskan; takhrij
  nuzul Bukhari 1145/Muslim 758 (237), tasbih-kurma at-Tirmidzi 3464 (239); Abrawiz
  bukan "Anburwiz" (242); Khathirah 244 diterjemahkan eksplisit soal budak perempuan
  kecil dan remaja dengan pagar tegas perlindungan anak/persetujuan/hak istri — nasihat
  historisnya tidak boleh diikuti; nisbah bait 244 terverifikasi Abu Muhammad
  Rizqullah at-Tamimi. Rincian di `docs/SHAID-AL-KHATIR-KHATHIRAH-236-245.md`.
- Keterbatasan: harakat editorial belum ditinjau ahli; al-Khanji/tahqiq Amir bin Ali
  Yasin tidak dibandingkan; beberapa bacaan dicatat terbuka.
- Katalog *Shaid al-Khatir*: Muqaddimah dan Khathirah 1–245 dapat dibaca.

## Subjudul kartu katalog: pengarang — judul asli

Atas permintaan Rino dari tangkapan layar katalog, subjudul semua kartu kini format
**nama pengarang — judul asli**, mis. "Henry David Thoreau — Civil Disobedience",
"Plato — Greater Hippias", "Imam an-Nawawi — الأربعون النووية". Kartu tetap ringkas:
kategori, judul, subjudul, tombol "Baca" di kanan bawah; tanpa kolom putih dan tanpa
pill status. Format dikunci di generator (`tools/build.mjs`) dan validator
(`tools/validate.mjs`) agar paket berikutnya tidak memundurkannya. Judul asli
*Hippias Mayor/Minor* disederhanakan menjadi "Greater Hippias"/"Lesser Hippias".

## Validasi

Generator menulis ulang seluruh halaman, `validate.mjs` lulus, `build.mjs --check`
lulus, simulasi overlay delta ke basis `dc60e0c` lulus keduanya. Katalog 20 judul:
tiga belas buku selesai termasuk *Hippias Mayor*, *Shaid al-Khatir* 1–245, semua
tombol hanya "Baca". Verifikasi halaman hidup dan workflow masuk antrean malam.

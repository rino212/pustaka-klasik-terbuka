# Audit contoh Injil Barnabas Bab 1–4 (Pustaka Klasik Terbuka, Klasik Dunia)

Tanggal audit: 2026-12-24. Status: contoh bahan, belum masuk staging, belum diunggah.
Kualitas: Draf AI disunting Ren, belum ditinjau editor manusia independen.
Lisensi terjemahan Indonesia: menunggu keputusan proyek.

## Berkas
- `books/injil-barnabas.json` — metadata buku (Bab 1–4, kitab utuh 222 bab, belum selesai).
- `chapters/injil-barnabas-bab-1.json` — Prolog Ragg (3 paragraf) + Bab I (2 paragraf) = 5 paragraf; Inggris 555 kata, Indonesia 447 kata.
- `chapters/injil-barnabas-bab-2.json` — Bab II, 4 paragraf; Inggris 280 kata, Indonesia 214 kata.
- `chapters/injil-barnabas-bab-3.json` — Bab III, 1 paragraf panjang utuh; Inggris 231 kata, Indonesia 177 kata.
- `chapters/injil-barnabas-bab-4.json` — Bab IV, 1 paragraf panjang utuh; Inggris 281 kata, Indonesia 227 kata.
- Total: 11 paragraf baca; Inggris 1.347 kata, Indonesia 1.065 kata.
- Skema mengikuti template `frankenstein-bab-16.json` dan `frankenstein-shelley.json` (staging tidak diubah).

## Sumber teks Inggris
- Lonsdale & Laura Ragg, *The Gospel of Barnabas Edited and Translated from the Italian MS. in the Imperial Library at Vienna* (Oxford: Clarendon Press, 1907).
- Teks arsip: https://archive.org/stream/gospelbarnabas00ragggoog/gospelbarnabas00ragggoog_djvu.txt (OCR dwibahasa Italia–Inggris bergantian halaman, banyak salah baca OCR).
- Transkripsi bersih penyilang: https://en.wikisource.org/wiki/The_Gospel_of_Barnabas/The_Gospel_of_Barnabas (halaman induk Wikisource hanya memuat pindaian awal; subhalaman ini memuat teks penuh Ragg).
- Paragraf Ragg dipertahankan persis satu-satu, termasuk paragraf raksasa Bab III dan IV yang tidak dipecah. Catatan kaki dan catatan tepi Arab Ragg tidak dimasukkan sebagai paragraf baca.
- Tiga koreksi terhadap transkripsi Wikisource sesudah penyilangan OCR arsip 1907:
  1. Bab 1 nyanyian Maria: `exalt` (Wikisource: `exult`) dan tanda kutip pembuka sebelum `Know`.
  2. Bab 2: `thou shalt call` (Wikisource: `thou shall call`).
  3. Bab 4: klausa `whereupon the angel of the Lord comforted them, saying:` yang hilang di Wikisource dikembalikan.
- Keputusan editorial: prolog tanpa nomor Ragg diletakkan di awal Bab 1 (BAR-01.01–01.03) agar klaim kitab terbaca sebelum isinya; dinyatakan dalam `division_note` Bab 1. Bila pola situs menghendaki prolog sebagai unit tersendiri, pisahkan tiga paragraf pertama menjadi unit prolog tanpa mengubah ID isi Bab I (BAR-01.04–01.05 perlu penomoran ulang).

## Penulisan jujur (wajib, sudah masuk metadata + intro Bab 1 + kolofon tiap bab)
- Naskah Italia akhir abad ke-16 di Perpustakaan Nasional Austria, Wina, Cod. 2662.
- Naskah Spanyol hilang; salinan parsial abad ke-18 (Bab 1–120) di Fisher Library, University of Sydney (Nicholson 41), ditemukan 1976.
- Isi 222 bab.
- Bukan bukti tulisan Barnabas abad ke-1; para ahli menilai penyusunan akhir Abad Pertengahan atau awal zaman modern (rentang usulan abad ke-14 sampai sekitar 1600; naskah tertua akhir abad ke-16).
- Sebutan "Injil Barnabas" dalam Dekret Gelasian (daftar yang dikaitkan dengan Paus Gelasius, wafat 496, umumnya dinilai lebih muda) belum terbukti menunjuk kitab yang sama ini; tidak ada naskah kuno, kutipan kuno, atau naskah Arab kuno kitab ini yang dikenal.
- Edisi Arab 1908 (Kairo, Rashid Rida) diterjemahkan dari bahasa Inggris Ragg 1907, bukan dari naskah Arab kuno.
- Situs tidak mengklaimnya Injil asli; pembaca menilai sendiri.

## Hak
- Lonsdale Ragg (1866–1945): wafat 1945, lebih dari 70 tahun.
- Laura Ragg (Laura Maria Roberts Ragg): wafat 3 Januari 1962 di Bath (catatan probate Inggris 1962; Wikidata Q18910941 mencatat 1866–1962). Ini temuan penting audit.
- Teks Inggris Ragg terbit 1907 sehingga domain publik di Amerika Serikat, dan Wikisource menandainya PD/US. Tetapi di yurisdiksi seumur hidup pencipta + 70 tahun — termasuk Indonesia dan Britania — hak atas terjemahan Inggris bersama Lonsdale & Laura Ragg mungkin masih berlaku sampai akhir 2032 (1962 + 70), karena dihitung dari pencipta terakhir yang wafat.
- Akibat: jangan nyatakan teks Inggris Ragg domain publik di Indonesia. Metadata dan tiap bab sudah menandai `rights_status` "perlu keputusan hak". Pilihan proyek sebelum terbit: (a) terima risiko/penilaian hukum tersendiri, (b) terjemahkan langsung dari teks Italia naskah Wina (anonim abad ke-16) tanpa menyalin ungkapan khas Ragg, atau (c) tampilkan teks Inggris dengan atribusi sambil menunggu keputusan lisensi. Contoh ini dibuat sesuai tugas; keputusan ada pada Rino/Ren.
- Terjemahan Indonesia di sini karya baru proyek; lisensinya menunggu keputusan proyek.

## Catatan isi Bab 1–4
- Prolog menolak sebutan Yesus anak Allah, penolakan sunat, dan penghalalan makanan najis; Paulus disebut tertipu.
- Bab 1–4 dekat dengan Lukas 1–2 dan Matius 1, tetapi Yesus konsisten disebut nabi; kelahiran tanpa sakit berbeda dari Al-Qur'an surah Maryam (dicatat Ragg).
- Bab 3 menjejalkan Herodes, Augustus, Pilatus, Hanas dan Kayafas dalam satu penanda waktu — contoh ketidaktepatan yang dipakai para ahli menilai umur penyusunan; ditandai di intro Bab 3.

## Belum dikerjakan
- Bab 5–222, verifikasi visual halaman pindaian Ragg per paragraf (penyilangan saat ini OCR arsip + transkripsi Wikisource), keputusan hak teks Inggris, keputusan unit prolog tersendiri atau gabung Bab 1, dan integrasi katalog/staging.

## Revisi keputusan Rino — terjemah langsung dari Italia

Rino memilih opsi (b): teks asli yang diterbitkan adalah bahasa Italia naskah Wina Cod. 2662 dengan ejaan lamanya (transkripsi edisi Ragg 1907), terjemahan Indonesia dibuat langsung dari Italia, dan terjemahan Inggris Ragg hanya pembanding yang tidak disalin. Dengan itu persoalan hak Laura Ragg (wafat 1962) dihindari; teks Italia abad ke-16 domain publik. Mode bahasa halaman baca kini berlabel "Teks Italia" (`original_language`), bukan "Teks Inggris".

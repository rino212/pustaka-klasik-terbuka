# Pelajaran 87 — Injil Barnabas Bab 185–196 dan Contoh Pola Hayy ibn Yaqzhan

Tanggal: 24 Desember 2026. Basis: commit `3c182c7` (Barnabas Bab 1–184, Al-Fisal selesai potongan, katalog 25 judul). Delta ini disiapkan untuk unggahan langsung ke `main` satu Allow; verifikasi live masuk antrean malam.

## Injil Barnabas Bab 185–196 (12 bab)

- Teks Italia ejaan lama naskah Wina Cod. 2662 (transkripsi edisi Ragg 1907, cetak Italia hlm. 416–440), terjemahan Indonesia baru langsung dari Italia: 3.739 kata Italia / 3.331 kata Indonesia. Inggris Ragg hanya pembanding batas/makna, tidak disalin (Laura Ragg wafat 1962).
- Penomoran proyek satu di bawah numeral tercetak Ragg terverifikasi berurutan: Bab 185 = CLXXXVI … Bab 196 = CXCVII. Berikutnya Bab 197 = CXCVIII mulai halaman Italia 440.
- Tema: doa Hagai dan Hosea terbakar kasih (185–187), matahari berhenti dan kerendahan hati (188), janji Mesias Ishak atau Ismail dan kitab tua Musa–Yosua (189–190), Lazarus sakit, dibangkitkan, dan rencana membunuhnya (191–195), kapak sempurna (196).
- Sejarah jujur dan pagar isi tiap bab; penanda penyusunan jauh sesudah abad ke-1 ditandai khusus, antara lain kitab Musa/Daud "tercemar tradisi" (188), Ismail bapak Mesias dalam kerangka kitab (189–190), dan anakronisme Lazarus pemilik Magdala/Betania (193).
- Judul Bab 193 hilang di OCR Italia dan dipulihkan dari urutan serta halaman Inggris; bacaan OCR ragu dicatat token-per-token di catatan penerjemah tiap bab dan dipertahankan apa adanya. Belum dikolasi foto naskah Wina — dinyatakan terbuka. Catatan sumber: `docs/BARNABAS-BAB-185-196-CATATAN-SUMBER.md`.
- Katalog: Barnabas Bab 1–196 dari 222, `upload_order` 74.

## Hayy ibn Yaqzhan — contoh pola (cocok bersyarat)

Paket contoh pola Rino diaudit dan diimpor selektif: 5 unit saja (Muqaddimah ¶1–4 dan Bagian 1.1–1.4, kisah ¶33–57), katalog menjadi 26 judul, `upload_order` 75. Vonis: **cocok bersyarat** — kelanjutan menunggu keputusan Rino soal pola dan apakah muqaddimah diteruskan; sebelum tranche massal matn perlu dicocokkan ke cetakan fisik edisi Ahmad Amin atau edisi Gauthier 1900 (domain publik).

- Sumber/hak: Ibnu Thufail wafat 581 H/1185 M, matn domain publik. Teks mengikuti transkripsi pembanding edisi Ahmad Amin (Dar al-Ma'arif, Dzakhair al-Arab 8, 1952) di mashraba.org, yang situsnya sendiri nyatakan **belum terverifikasi** (keputusan editorial dan harakat AI); catatan kaki/judul/penomoran Amin tidak disalin. Amin wafat 1954 sehingga aparatnya pun sudah lewat hidup+70 di Indonesia (berakhir akhir 2024), tetapi tetap tidak disalin. Syamilah book/9734 dan OpenITI mulai langsung kisah tanpa muqaddimah; varian kata mengikuti Amin/Mashraba dan dinyatakan terbuka di `source_audit` tiap unit.
- Teks Inggris tidak ada dalam paket. Catatan hak bila kelak dipakai: Ockley 1708 (Gutenberg #16831) domain publik juga di Indonesia; #34572 terjemahan Paul Brönnle (1907/1910) domain publik di AS, tahun wafat penerjemah belum diverifikasi sehingga status hidup+70 Indonesia belum dipastikan; revisi Fulton 1929 tidak dipakai.
- Terjemahan Indonesia tulisan baru proyek, lengkap termasuk elipsis terbuka; syarah 853–908 kata/unit, 6 frasa Arab persis dalam matn, 7 faedah, rujukan 4–5, label "Draf AI disunting Ren, belum ditinjau ahli independen", lisensi menunggu keputusan. Hadis gambar Adam dinyatakan sahih Bukhari-Muslim tanpa nomor karena belum diverifikasi; nisbat syathahat Bistami/Hallaj dan bait al-Ghazali dinyatakan diperselisihkan. Pagar tiap unit: alegori bukan fakta sejarah/sains, bukan fatwa/takfir, generasi spontan dan fisiologi Galen dikoreksi sains modern secara hormat.
- Koreksi audit saat impor: judul asli katalog/metadata diganti Arab حي بن يقظان (subjudul kartu "Ibnu Thufail al-Andalusi — حي بن يقظان"), `unit_numbering` diluruskan agar Bagian 1.1–1.4 terbedakan di daftar isi, judul Arab tujuh bagian diberi harakat, awalan judul ganda dihapus, pernyataan harakat editorial dilengkapi, `rights_audit` dilengkapi, addendum audit ditambahkan ke `docs/HAYY-IBN-YAQZHAN-CONTOH-POLA.md`. Entri katalog dibuat hanya untuk Hayy; katalog/metadata utuh paket tidak diimpor.
- Keterbatasan jujur: transkripsi Amin belum terverifikasi cetakan fisik, kolasi penuh antar-edisi belum dilakukan, harakat editorial belum ditinjau ahli — semua dinyatakan di unit/docs.

## Katalog, reader, validasi

- Katalog 26 judul; daftar semua judul terbaru dulu: Hayy (75), Barnabas (74), Al-Fisal (73); populer 5+5 dan daftar 15 judul/halaman tidak berubah.
- Reader halaman geser kanan = berikutnya, kontrol ringkas ‹ 1 dari 4 ›, zoom dan landscape, hero teks kecil, footer Syamil Pustaka + penghitung pengunjung, dan panel admin Worker aktif tanpa placeholder tidak regresi.
- Generator menulis 1.793 berkas; `tools/validate.mjs` lulus; `tools/build.mjs --check` mutakhir; simulasi overlay delta ke basis lulus keduanya dan identik staging.

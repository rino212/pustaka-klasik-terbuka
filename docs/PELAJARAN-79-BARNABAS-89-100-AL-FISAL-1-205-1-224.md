# Pelajaran 79 — Injil Barnabas Bab 89–100 dan Al-Fisal Bab 1.205–1.224

Delta direct-main dari basis commit `13bfda5` (katalog 25 judul, Barnabas Bab 1–88, Al-Fisal Muqaddimah + Bab 1.1–1.204). Tidak ada verifikasi live pada tahap penyiapan; verifikasi mengikuti antrean malam.

## Injil Barnabas Bab 89–100 (12 bab)

- Teks Italia ejaan lama naskah Wina Cod. 2662 dari transkripsi edisi Ragg 1907, cetak Italia hlm. 208–234; terjemahan Indonesia langsung dari Italia (±4.331 kata Italia / ±3.567 kata Indonesia). Inggris Ragg hanya pembanding, tidak disalin (Laura Ragg wafat 1962).
- Penomoran proyek satu di bawah numeral tercetak Ragg berlanjut: Bab 89 = XC sampai Bab 100 = CI, dicatat tiap bab. Judul Bab 99 (C) tidak terbaca OCR Italia, dipulihkan dari urutan dan halaman Inggris, dicatat terbuka.
- Sejarah jujur di kolofon tiap bab: naskah Italia akhir abad ke-16, 222 bab, bukan bukti tulisan Barnabas abad ke-1, ahli menilai akhir Abad Pertengahan/awal zaman modern, Dekret Gelasian belum terbukti kitab yang sama, terjemahan Arab 1908 dari Inggris Ragg. Pagar isi membedakan redaksi khas dari Alkitab/Al-Qur'an.
- Katalog Bab 1–100 dapat dibaca, berikutnya Bab 101, `upload_order` 58.
- Keterbatasan: bacaan Italia dipulihkan dari OCR Ragg yang ragu (daftar per bab di catatan penerjemah), belum dikolasi foto naskah Wina.

## Al-Fisal Bab 1.205–1.224 (20 unit)

- Impor selektif unit baru saja dari dua paket; katalog/metadata utuh paket tidak diimpor. Jilid 3 hlm. cetak 104–143, Syamilah /405–/444, berurutan tanpa celah/duplikat/pergeseran dari 1.204.
- Kepala fasal: nikmat atas orang kafir (205), Kitab al-Iman (206–209), al-Iman wa al-Kufr (210–214), al-Kufr wa asy-Syirk (215), tasmiyat al-mu'min/iman–Islam (216–220), man yukaffar wa la yukaffar (221–224).
- Syarah 851–998 kata/unit, tepat 6 frasa persis matn, 7 faedah spesifik, matn 0 token Arab gundul, elipsis terbuka, label "Draf AI disunting Ren". Takhrij jujur: hadis Qadariyah–Murji'ah, perpecahan 73 golongan, dan tark ash-shalah dinyatakan diperselisihkan/tidak sahih menurut Ibnu Hazm; hadis membakar diri (223) berpagar bukan anjuran menyakiti diri.
- Koreksi audit: judul dinormalkan "Bab 1.NNN — …" (judul panjang paket ke `meta_description`), `fasal_title_id` konstanta basis dengan kepala fasal sebenarnya di `source_audit`, pagar polemik hormat eksplisit ditambah ke intro tiap unit, kunci ekstra `section_label` dibuang, dua entri `quotation_audit` salah jangkar (unit 217 dan 219) dibuang.
- Katalog Muqaddimah + Bab 1.1–1.224, belum kitab utuh, `upload_order` 59.
- Keterbatasan: harakat editorial belum ditinjau ahli independen; tashif perlu cocok cetakan fisik Khanji; sebagian takhrij tanpa nomor hadis karena belum diverifikasi penomorannya.

## Katalog dan reader

25 judul, daftar semua judul terbaru dulu Al-Fisal (59), Barnabas (58); populer 5+5, daftar 15 judul/halaman, footer Syamil Pustaka + penghitung pengunjung, admin Worker `base_url` aktif utuh. Reader halaman geser kanan = berikutnya, kontrol ringkas ‹ 1 dari 4 ›, zoom/landscape, dan hero teks kecil tidak berubah.

## Validasi

Generator menulis 1.559 berkas, `validate.mjs` lulus, `build.mjs --check` mutakhir; simulasi overlay delta ke basis `13bfda5` lulus keduanya dan identik staging.

Commit saran: `Tambah Injil Barnabas Bab 89-100 dari Italia dan Al-Fisal Bab 1.205-1.224`.

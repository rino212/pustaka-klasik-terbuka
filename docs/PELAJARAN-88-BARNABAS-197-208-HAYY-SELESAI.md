# Pelajaran 88 — Injil Barnabas Bab 197–208 dan Hayy ibn Yaqzhan Selesai

Tanggal: 24 Desember 2026. Basis: commit `faeedc2` (Barnabas Bab 1–196, Hayy contoh pola 5 unit, katalog 26 judul). Delta ini disiapkan untuk unggahan langsung ke `main` satu Allow; verifikasi live masuk antrean malam.

## Injil Barnabas Bab 197–208 (12 bab)

- Teks Italia ejaan lama naskah Wina Cod. 2662 apa adanya (`iessu`, `he`, `DIO`, tanda `•`), transkripsi edisi Ragg 1907 cetak Italia hlm. 440–460, disilangkan dua salinan Archive.org edisi sama; terjemahan Indonesia baru langsung dari Italia: 3.255 kata Italia / 2.846 kata Indonesia. Inggris Ragg hanya pembanding, tidak disalin (Laura Ragg wafat 1962).
- Penomoran proyek satu di bawah numeral tercetak Ragg: Bab 197 = CXCVIII … Bab 208 = CCIX. Berikutnya Bab 209.
- Tema: Lazarus guru mati dengan baik (197), setetes air mata memadamkan neraka (198), masuk Yerusalem batu-batu berseru (199), perempuan berzina dan domba hilang (200–201), murka atas Yerusalem (202–203), minyak Maria dan Yudas menawar 30 keping (204), pengakuan bukan Allah bukan Mesias (205), setan di punggung (206), Ismail anak Abraham dan seribu orang mati di bait (207), Jibril menghibur Maria (208).
- Sejarah jujur dan pagar isi tiap bab; penanda penyusunan jauh sesudah abad ke-1 ditandai, terutama Bab 207 (Ismail anak yang hendak dibunuh dan leluhur Mesias — Alkitab menyebut Ishak, Al-Qur'an tidak menyebut nama anak itu). OCR ragu dicatat terbuka per bab; judul Italia Bab 208 tidak terbaca dan dipulihkan dari urutan + halaman Inggris berhadapan. Belum dikolasi foto naskah Wina — dinyatakan terbuka.
- Katalog: Barnabas Bab 1–208 dari 222, `upload_order` 76.

## Hayy ibn Yaqzhan — selesai sampai penutup kitab

Empat paket Rino (00.02–02.07, 03.01–04.08, 04.09–06.01, 06.02–06.05) diaudit dan diimpor selektif unit baru saja: 34 unit baru, total **39 unit tanpa celah/duplikat** (Muqaddimah 4, Bagian 1: 4, 2: 7, 3: 2, 4: 10, 5: 7, 6: 5). Katalog/metadata utuh paket tidak diimpor. Audit lengkap: `docs/HAYY-IBN-YAQZHAN-00.02-06.05-AUDIT.md`.

- **Penutup terverifikasi**: Syamilah book/9734 halaman 30 adalah halaman terakhir dan berakhir salam penulis yang sama dengan akhir matn 06.05 (perpisahan Asal/Salaman, kembali beribadah di pulau, permohonan uzur/ampunan, salam penutup). Metadata `completed: true`, status "Selesai — Muqaddimah dan Bagian 1–6 dapat dibaca (39 unit) sampai penutup kitab; potongan berelipsis, bukan matn utuh", `upload_order` 77.
- Semua unit: matn berharakat 0 token gundul, syarah 725–929 kata, 6 frasa persis matn, 7 faedah, rujukan ≥4, takhrij jujur, label "Draf AI disunting Ren, belum ditinjau ahli independen", lisensi menunggu keputusan. Pagar akal–wahyu, uzlah, fana/musyahadah, dan kritik jumhur/fuqaha di penutup disajikan hormat ber-atribusi; bukan fatwa, bukan vonis masa kini.
- Koreksi audit: awalan "Bagian N —" ganda dihapus; ejaan Asal diluruskan mengikuti Syamilah (varian Absal terbuka); lompatan senyap antara 06.04–06.05 (Syamilah hlm. 29 tengah) ditandai `[...]` dan dijelaskan; kejujuran terjemahan ditambahkan — terjemahan Indonesia **bersifat ringkas mengikuti potongan matn berelipsis**, bukan terjemahan harfiah lengkap; entri katalog Hayy diperbarui status/`upload_order` saat penggabungan delta.
- Keterbatasan jujur: syarat verifikasi cetakan fisik edisi Ahmad Amin/Gauthier 1900 belum terpenuhi dan tidak diklaim; Muqaddimah + kisah awal dari transkripsi Mashraba atas edisi Amin 1952 yang belum terverifikasi; matn potongan berelipsis, harakat editorial belum ditinjau ahli, varian antar-edisi belum dikolasi penuh.

## Katalog, reader, validasi

- Katalog 26 judul; daftar semua judul terbaru dulu: Hayy (77), Barnabas (76), Al-Fisal (73); populer 5+5 dan daftar 15 judul/halaman tidak berubah.
- Reader halaman geser kanan = berikutnya, kontrol ringkas ‹ 1 dari 4 ›, zoom dan landscape, hero teks kecil, footer Syamil Pustaka + penghitung pengunjung, dan panel admin Worker aktif tanpa placeholder tidak regresi.
- Generator menulis 1.839 berkas; `tools/validate.mjs` lulus; `tools/build.mjs --check` mutakhir; simulasi overlay delta ke basis `faeedc2` lulus keduanya dan identik staging.

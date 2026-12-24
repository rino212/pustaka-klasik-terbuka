# Pelajaran 96 — Dante Purgatorio 25–33 + Paradiso 1–3 dan Matsnawi 1.85–1.104

Delta direct-main dari basis commit `3a5d870` (katalog 28 judul, Dante Inferno 1–34 + Purgatorio 1–24, Matsnawi bait 1–1517). Tanpa verifikasi live; verifikasi malam.

## Dante — Purgatorio selesai, Paradiso mulai

- Purgatorio Kanto 25–33 selesai dan Paradiso Kanto 1–3 (12 kanto): 590 paragraf terzina, 1.746 baris, 11.779 kata Italia / 10.823 kata Indonesia.
- Teks Italia Project Gutenberg #1012 apa adanya, terjemahan Indonesia baru langsung dari Italia per terzina; Longfellow/Cary hanya pembanding tidak disalin; rima terza rima tidak dipertahankan, dinyatakan terbuka.
- Pagar teologi historis tiap kanto: puisi teologi Kristen abad ke-14, bukan fatwa/dalil Islam, bukan vonis atas komunitas masa kini. Pagar spesifik antara lain tubuh bayangan Stazio (25), teriakan Sodom/Pasifae bukan vonis masa kini (26), perempuan Eden tidak dinamai sebelum Dante menamainya (28), alegori kereta bukan fakta sejarah (32), nubuat 515 tanpa menamai sosok (33), kosmologi Paradiso bukan astronomi masa kini (Para 1–2), Piccarda bukan vonis atas perempuan masa kini (Para 3).
- Katalog: status "Inferno 1–34 dan Purgatorio 1–33 selesai, Paradiso 1–3 dapat dibaca; belum lengkap", berikutnya Paradiso Kanto 4, upload_order 92, minutes 700.
- Keterbatasan: belum ditinjau ahli Dante/Italia, basis tunggal #1012 tanpa kolasi Petrocchi.

## Matsnawi 1.85–1.104

- Impor selektif 20 unit baru saja, katalog/metadata utuh paket tidak diimpor. Bait 1518–1877 berurutan tanpa celah/duplikat/pergeseran; elipsis 6 bait Ganjoor bagian 29 tetap terbuka, tidak ada elipsis baru.
- Ganjoor bagian 94 hanya menampilkan bilah alat; 4 baitnya (1845–1848, unit 01.103) dicocokkan indeks+cermin dan dinyatakan belum tercek langsung.
- Syarah 836–924 kata/unit, tepat 6 frasa persis matn, 7 faedah spesifik, takhrij jujur, pagar bukan fatwa/wahyu/takfir, label "Draf AI disunting Ren", atribusi Ganjoor.
- Koreksi audit: slug per-unit mat-01-85…104, format bait dinormalisasi, artefak tanda baca dibersihkan, 22 jangkar quotation_audit diganti frasa persis matn, catatan internal pekerja dihapus, metadata kitab diselaraskan bait 1–1877.
- Katalog bait 1–1877, upload_order 91, minutes 648. Audit lengkap: `docs/MATSNAWI-1-85-1-104-AUDIT.md`.
- Terbuka: vokalisasi Persia belum ditinjau ahli, kolasi antar-edisi belum dilakukan, penomoran Ganjoor bisa bergeser ±1 dari Nicholson.

## Katalog/reader/hero

28 judul, daftar terbaru dulu Dante (92), Matsnawi (91); populer 5+5, daftar 15 judul/halaman, kartu pengarang—judul asli + tombol Baca kanan bawah tanpa pill/kolom putih, footer Syamil Pustaka + penghitung, admin Worker `base_url` aktif utuh tanpa placeholder. Reader halaman geser kanan = berikutnya, kontrol ringkas ‹ 1 dari 4 ›, zoom/landscape, hero teks kecil tidak regresi.

## Validasi

Staging gabungan generator menulis 2.029 berkas, `validate.mjs` lulus, `build.mjs --check` mutakhir; simulasi overlay delta ke basis 3a5d870 lulus keduanya dan identik staging.

Commit saran: `Tambah Dante Purgatorio 25-33 Paradiso 1-3 dan Matsnawi 1.85-1.104`

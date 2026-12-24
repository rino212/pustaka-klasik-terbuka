# Audit Al-Fisal Bab 1.285–1.304

Basis staging Barnabas 1–136 + Al-Fisal Muqaddimah dan 1.1–1.284 (commit 9373a69, katalog 25).
Dua paket (01.285–01.294 dan 01.295–01.304) diaudit selektif: tepat 20 unit baru diimpor,
katalog/metadata utuh paket tidak diimpor. Berurutan tanpa celah/duplikat/pergeseran dari
1.284, jilid 4 hlm. cetak Khanji 118–157 (Syamilah book/6521 /565–/604, dua halaman per
unit), berikutnya seq /605 j4 hlm. 158. Tema: akhir wujuh al-fadl dan perang Ali (285–289),
imamah al-mafdhul, syarat dan akad imamah (290–291), amar makruf dan salat di belakang
fasik (292–294), lalu syuna‘ asy-Syi‘ah (295–297), al-Khawarij (298), al-Mu‘tazilah
(299–303), dan al-Murji’ah (303–304).

Normalisasi sesuai pola unit basis terakhir, semua 20 unit: judul `Bab 1.NNN — …`
(paket memakai kepala fasal transliterasi sebagai judul), `fasal_title_id` konstanta basis
"Bab 1 — Enam Kelompok Penentang dan Bab Bukti" dengan kepala fasal sebenarnya dicatat di
`source_audit.text_basis`, kunci ekstra `section_label` dihapus, awalan pola basis pada
`meta_description` (sekaligus `Dzkr` menjadi `Dzikr`), pagar polemik hormat eksplisit
ditambahkan di intro dan penutup syarah tiap unit (kritik doktrin historis abad ke-5 H
Ibnu Hazm, bukan vonis/takfir/kebencian atas orang/komunitas masa kini, bukan izin
kekerasan/diskriminasi, hak warga utuh, bukan fatwa). Penutup syarah 1.295 paket terputus
pada "Pagar syarah ini tegas:" dan dilengkapi. `quotation_audit[0]` unit 1.300 diselaraskan
harakatnya persis matn (لِيَبْلُوَكُمْ). Transliterasi 1.294 `ar dhu` menjadi `ardhu`.

Hasil audit: syarah 916–1.028 kata/unit (hitungan validator), tepat 6 frasa Arab persis
dalam matn dan 7 faedah spesifik unik per unit, 0 token Arab gundul di luar kutipan tashif
Syamilah dalam `source_audit.text_basis` (sama seperti unit basis), takhrij jujur
(dhaif/diperselisihkan/belum terverifikasi dilabeli, tidak disajikan sahih), elipsis [...]
terbuka, label "Draf AI disunting Ren, belum ditinjau ahli independen".

Catatan kejujuran: unit 1.290–1.294 adalah potongan pilihan berelipsis banyak (12–19
elipsis, matn sekitar separuh unit lain), bukan matn utuh dua halaman; keterbukaan itu
dipertegas di intro dan `source_audit` tiap unit tersebut, dan klaim docs paket "matn
potongan utuh" tidak dipertahankan untuk kelima unit itu. Harakat editorial belum ditinjau
ahli independen; matn belum dicocokkan kata demi kata ke Syamilah/cetakan fisik Khanji
dalam audit ini (halaman Syamilah/cetak diambil dari paket).

Katalog dan metadata Al-Fisal diperbarui ke Muqaddimah + 1.1–1.304 (jilid 4 hlm. cetak
2–157), belum kitab utuh; `upload_order` Al-Fisal diset 67 dengan asumsi Barnabas 66 oleh
koordinator (Barnabas tidak diubah di staging ini). Generator, validator, dan
`build --check` lulus di staging ini. Belum di-push dan belum diverifikasi live.

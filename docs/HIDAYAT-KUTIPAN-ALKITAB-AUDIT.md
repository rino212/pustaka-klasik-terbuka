# Audit Kutipan Alkitab Hidayat al-Hayara — Parakletos, Bim'od Me'od, Yesaya 42

Tanggal audit: 2026-12-24. Auditor: Ren (subagen audit). **Staging saja: tidak ada push, tidak ada verifikasi live.** Barnabas dan katalog tidak disentuh.

## Cakupan yang diperiksa

Pencarian teks `periklytos/parakletos/bim'od/me'od/Yesaya 42/Yohanes 14–16/Kejadian 17` dan sejenisnya di `content/khazanah-islam/matn/hidayat-al-hayara-ibnu-qayyim/` (53 unit potongan), lalu pembacaan unit terkait kutipan Alkitab: 3.1–3.13, 3.17, 3.18, 6.2, 6.3, 7.6–7.9.

## Temuan utama (sudah benar sebelum audit ini, dipertahankan)

- **Parakletos (3.4, 3.5, 3.12, 6.2):** teks Yunani yang terpelihara membaca *parakletos* (penolong/pendamping/pembela), bukan *periklytos* (terpuji); tidak ada naskah Yunani kuno yang mendukung *periklytos*. Yohanes 14:26 menyebutnya Roh Kudus dan 14:17 diam di dalam murid; tafsir Kristen Roh Kudus dicatat adil, bacaan Ahmad dicatat sebagai tafsir sifat yang berhadapan dengan konteks itu, bukan fakta bahasa. Arkun al-'alam Yohanes 14:30 ditandai rujukannya Iblis, bukan basyarah.
- **Bim'od me'od (3.6, 7.9):** Kejadian 17:20 *bim'od me'od* berarti sangat-sangat/amat banyak; *me'od* kata keterangan umum, bukan nama Muhammad. Yang terverifikasi adalah janji berkat Ismail dan bangsa besar; tafsir puncaknya diperselisihkan, dan Kejadian 17:21 (perjanjian dengan Ishak) dicatat di 7.9.
- **Yesaya 42 (3.9, 3.10):** termasuk basyarah terkuat **untuk didiskusikan** karena gabungan sifat Hamba (pilihan, Roh atasnya, keadilan bagi bangsa-bangsa, suara lembut, terang, pembebasan), dengan konteksnya: Yesaya 41:8 Israel hamba-Ku, Matius 12:18–21 mengutipnya untuk Yesus, tafsir Yahudi umum Israel, sebagian sarjana sosok nabi/raja anonim zaman pembuangan. Tambahan terjemahan penulis ("tidak tertawa", "menghidupkan hati", "cahaya tidak padam") ditandai bukan lafaz Ibrani.
- Unit basyarah lain (Ulangan 18/33 di 3.3, Habakuk/Simeon di 3.7, Mazmur 149/45 di 3.8, nama Ahmad Asy'iya/Habakuk/Daniel di 3.11, Iliya/anggur Hizqil di 3.12, tahrif Kejadian di 3.17, tongkat Yehuda/Yesaya 11 di 3.18, Ka'b di 3.13/6.3, Yesaya 1/9/11 dan Barukh di 7.6–7.8) sudah membedakan teks terverifikasi, terjemahan Arab penulis, dan tafsir polemiknya, termasuk menandai parafrase "ya Muhamad"/"pujian Ahmad" bukan bunyi Ibrani.

## Koreksi yang diterapkan langsung di staging

1. **3.6 gematria dan transliterasi:** judul `Mu'od Mu'od` → `Bim'od Me'od`; `bim'od m'od` → `bim'od me'od`; "dua belas raja" → "dua belas pemimpin" (*nesi'im*). Klaim lama "nilai huruf m'od m'od sama dengan Muhammad, 92" diluruskan: *me'od me'od* saja bernilai 90; angka 92 hanya muncul bila kata depan *bi-* ikut dihitung, jadi bukan nama tersandi. Kata Inggris "necessarily" diganti "belum tentu". Transliterasi Arab penulis *mu'od* di matn/terjemahan tidak diubah, hanya dibedakan dari *me'od* Ibrani di syarah/audit.
2. **3.5 dan 6.2:** penyebutan eksplisit *periklytos* ditambahkan (sebelumnya hanya "etimologi pujian lemah"/Parakletos Roh Kudus), agar pelurusan yang sama terbaca di semua unit Parakletos.
3. **3.9 judul dan peringkat:** judul "Yesaya tentang Makkah dan Hamba Pilihan Yesaya 42" → "Hamba Pilihan Yesaya 42: Basyarah Terkuat yang Didiskusikan" (Makkah tidak ada dalam cuplikan unit ini); "Koresh" dilunakkan menjadi sosok nabi/raja anonim zaman pembuangan; ditambah penegasan terkuat = paling layak didiskusikan, bukan qath'i/disepakati.
4. **3.11 Daniel:** frasa syarah "nama terang dalam Daniel 3?" yang keliru/tertinggal tanda tanya diluruskan, kata Arab tak terjemah di syarah diganti "orang-orang", dan entri `quotation_audit` baru ditambahkan untuk kutipan busur yang dinisbatkan kepada Daniel: tidak ada dalam Daniel kanonik, paling dekat Habakuk 3:9 tanpa nama Muhammad.
5. **3.8 dan 3.18:** kalimat pagar baca eksplisit ditambahkan di intro (kritik doktrin historis abad ke-8 H, bukan vonis/takfir/kebencian atas komunitas masa kini), menyamakan pola unit lain.
6. **7.9:** catatan eksplisit *bim'od me'od* berarti sangat-sangat, bukan nama Muhammad, ditambahkan di syarah frasa dan audit kutipan, merujuk audit 3.6.

## Batas laju Syamilah — cek ulang per unit terkait

21 unit terkait (3.1–3.13, 3.17, 3.18, 6.2, 6.3, 7.6–7.9) kini memuat penanda eksplisit di `source_audit.shamela_role`: unit tanpa `shamela_urls` (3.2–3.9) dinyatakan tidak ada halaman Syamilah yang berhasil dibuka karena batas laju 429 dan wajib cek ulang kata demi kata sebelum diklaim penuh/utuh; unit dengan 1–3 URL dinyatakan hanya halaman itu yang dibuka, halaman lain rentangnya belum dicek ulang. Rentang Syamilah di rujukan dinyatakan pemetaan halaman, bukan klaim dibuka. **Tidak ada klaim teks penuh/utuh**; kitab tetap potongan pilihan berelipsis.

## Invarian yang dipertahankan

Syarah ≥650 kata, 6 frasa, 7 faedah, label "Draf AI disunting Ren, belum ditinjau ahli independen", dan pagar polemik hormat di semua unit terkait; matn Arab dan terjemahan penulis tidak diubah selain judul unit 3.6/3.9. Generator dan validator lokal dijalankan sesudah suntingan.

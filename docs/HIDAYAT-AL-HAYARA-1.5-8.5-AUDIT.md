# Audit Selektif Hidayat al-Hayara — Lima Paket (1.5–8.5)

Tanggal audit: 2026-12-24. Auditor: Ren (subagen audit). **Tidak ada push, tidak ada verifikasi live situs, staging basis tidak diubah.** Katalog/metadata utuh paket tidak diimpor; hanya unit baru yang disiapkan.

- Bahan ekstrak: `workspace/projects/hidayat-selesai-bahan/<rentang-paket>/` (5 subfolder)
- Unit terkoreksi siap impor: `workspace/projects/hidayat-selesai-unit-terkoreksi/` — **48 file** `hid-XX-YY.json`, nama mengikuti pola staging
- Basis pembanding (baca saja): `workspace/projects/mode-halaman-staging/` — Muqaddimah + 1.1–1.4

## Inventaris per paket

| Paket | Unit | Rentang |
|---|---:|---|
| 01.05-03.01 | 10 | 1.5, 1.6, 1.7, 2.1–2.6, 3.1 |
| 03.02-03.11 | 10 | 3.2–3.11 |
| 03.12-06.01 | 10 | 3.12–3.18, 4.1, 5.1, 6.1 |
| 06.02-07.08 | 10 | 6.2, 6.3, 7.1–7.8 |
| 07.09-08.05 | 8 | 7.9–7.11, 8.1–8.5 |
| **Total** | **48** | **1.5–8.5** |

Tiap paket hanya berisi unit baru + `entri-metadata-*.json` + docs + BACA-DULU; tidak ada katalog/metadata utuh/unit lama/HTML — pola impor selektif benar. Entri metadata paket **tidak dipakai apa adanya**: judul fasalnya tanpa awalan "Fasal N —" untuk fasal 2–8 (meregresi pola staging), lihat usulan di bawah.

## Penomoran: tanpa celah, duplikat, atau pergeseran nomor unit

Urutan 1.5–1.7, 2.1–2.6, 3.1–3.18, 4.1, 5.1, 6.1–6.3, 7.1–7.11, 8.1–8.5 berurutan persis menyambung contoh terbit 1.1–1.4; tidak ada ID ganda, tidak ada matn ganda (hash matn 48/48 unik), `fasal_number`/`unit_number`/`slug`/`page_slug` konsisten dengan nama file di semua unit. Rentang halaman cetak yang dialokasikan tiap unit juga berurutan tanpa celah dari hlm. 238 (1.5) sampai 593 (8.5).

**Pergeseran yang ditemukan bukan pada nomor unit, melainkan label halaman tampil** (lihat Koreksi 5).

## Apakah 8.5 benar penutup kitab? Ya — terverifikasi

- Isi 8.5 berakhir dengan an-Nur 24:39–40 lalu hamdalah penutup persis: «وَاللَّهُ أَعْلَمُ وَالْحَمْدُ لِلَّهِ أَوَّلًا وَآخِرًا… وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ» dan terjemahannya ditutup "SELESAI."
- Paket mencatat teks berakhir hlm. cetak 593 (Syamilah /376) dan /377 tidak ada (404).
- Verifikasi mandiri audit ini lewat pencarian web: teks Syamilah book/22707 via turath.io (dawahlibrary.org) untuk j2 hlm. 593 memuat penutup yang sama kata demi kata. Jadi **rentang kitab tuntas sampai akhir teks** — tetapi sebagai potongan pilihan berelipsis (lihat keterbatasan), bukan teks utuh.

## Hasil audit substansi (48/48 lulus kecuali koreksi di bawah)

- **Syarah ≥650 kata**: 801–1.027 kata/unit (dihitung seluruh field syarah; klaim docs paket 654–893 dengan metode hitung lebih sempit — keduanya di atas ambang).
- **6 frasa Arab persis dalam matn**: 48/48, dicek substring persis terhadap `arabic_vocalized`.
- **7 faedah** (`benefits`), 5 `lessons_for_youth`, 3 pertanyaan refleksi, 4 aplikasi pemuda, 5 pelurusan kesalahpahaman, 3–5 rujukan syarah: lengkap semua unit.
- **Harakat**: rasio tanda harakat/huruf Arab 0,81–0,88 di semua unit — berharakat rapat; dinyatakan jujur sebagai pelengkapan editorial belum ditinjau ahli independen.
- **Elipsis terbuka**: semua unit memuat `[...]` di matn dan terjemahan, dan intro/`source_audit.text_basis` menyatakan potongan/cuplikan serta halaman yang tidak ditampilkan. Catatan: di 1.5–2.6 jumlah `[...]` matn dan terjemahan tidak selalu sama (mis. 2.6: 13 vs 3) karena terjemahan merangkai cuplikan lebih panjang — bukan penyembunyian, tetapi pembaca tidak bisa memetakan elipsis satu-satu di rentang itu.
- **Pagar polemik hormat**: semua unit memuat pagar di `syarah.global_meaning` dan/atau `source_audit.original_writing` (kritik doktrin/teks historis abad 8 H, bukan vonis/kebencian atas Yahudi/Nasrani masa kini, bukan izin kekerasan/diskriminasi, bukan fatwa, hak warga utuh). Tidak ditemukan takfir atau kebencian dalam suara syarah; bahasa keras penulis diterjemahkan apa adanya lalu dipagari. Kelemahan: pagar tidak selalu tampak di intro (hanya 9/48) dan kata "takfir" tidak eksplisit — dikoreksi (Koreksi 4). Unit 6.1 pagarnya hanya di `source_audit` — ikut terkoreksi.
- **Takhrij/derajat jujur**: 3–6 entri `quotation_audit`/unit dengan field lengkap. Yang lemah dilabeli terang, antara lain: kisah Muqawqis/al-Harits dari al-Waqidi dinilai lemah (2.4–2.6), riwayat Ibnu Ishaq soal Khalidah sanad lemah (2.6), klaim etimologi *periklytos* dan *mu'od* lemah/ditolak sarjana bahasa (3.4, 3.6), parafrase Habakuk "ya Muhamad" bukan bunyi Ibrani (3.7), sanad gambar para nabi diperdebatkan (3.16), berita Ka'b atsar Israiliyat bukan hadis marfu' (6.3). Kutipan Taurat/Injil dibedakan antara teks terverifikasi (kitab/bab/ayat), terjemahan Arab penulis, dan tafsir polemiknya; tafsir Yahudi/Kristen yang berbeda dicatat. Tidak ditemukan hadis dhaif yang disajikan sebagai sahih dalam pemeriksaan audit ini; pemeriksaan ini berbasis field audit paket + kewajaran isi, bukan takhrij ulang penuh tiap riwayat.
- **Label & lisensi**: semua unit "Draf AI disunting Ren, belum ditinjau ahli independen." dan "Lisensi terjemahan dan syarah menunggu keputusan proyek." — tidak dikarang.
- **Sumber**: tahqiq Muhammad Ahmad al-Hajj, Dar al-Qalam–Dar asy-Syamiyah 1416 H/1996 M, Syamilah book/22707; catatan kaki pentahqiq dinyatakan tidak disalin di semua unit.

## Koreksi wajib yang diterapkan ke unit terkoreksi

1. **Format disamakan persis ke contoh terbit staging** (`hid-01-01.json`): urutan 34 field sama; urutan field syarah `global_meaning, phrase_sections, benefits, youth_application, misconceptions, references`; field frasa `arabic_phrase, heading, explanation`; field `source_audit` `text_basis, shamela_urls, shamela_role, rights, original_writing`. (Set field paket sebenarnya sudah sama; yang berbeda hanya urutan.)
2. **Judul diseragamkan** pola staging "Fasal X.Y — <title_id>" di 48 unit (sebelumnya campuran "Fasal 1 — …", "Mas'alah Ketujuh (6): …", "Sepuluh Majma' (1): …"). `title_id` tidak diubah.
3. **`fasal_title_id` 3.10–3.18**: suffix " (Unit N)" dibuang (9 unit) agar sama dengan judul fasal metadata.
4. **Pagar eksplisit di intro** 39 unit yang intronya belum menyebut masa kini: ditambah kalimat "Pagar baca: kritik doktrin historis abad ke-8 H ini bukan vonis, takfir, atau kebencian atas komunitas masa kini."
5. **Pergeseran label halaman ditandai jujur** di `source_audit.text_basis` 5 unit yang cuplikan tampilnya mendahului rentang alokasi unitnya: 6.2 (tampil 444–446, alokasi 448–454), 7.2 (468–470 vs 471–479), 7.3 (474–476 vs 480–488), 7.4 (477–479 vs 489–497), 7.5 (480–482 vs 498–504). Catatan koreksi audit ditambahkan: rentang alokasi jangan dibaca sebagai halaman yang seluruhnya ditampilkan. Isi matn tidak digeser/dikarang; `source_url` unit-unit itu memang menunjuk halaman cuplikan.
6. **`source_url` 1.7–2.6** (7 unit) yang menunjuk ibnalqayim.net diganti ke akar edisi acuan `https://shamela.ws/book/22707`, selaras pola staging; kejujuran bahwa halaman Syamilah rentang itu tidak berhasil dibuka (429) tetap tertulis di `text_basis` dan `shamela_urls` tetap kosong. (3.2–3.9 sudah memakai akar yang sama.)
7. **`done_key` 4.1–7.5** (10 unit) dinormalisasi dari `pkt-hidayat-al-hayara-XX-YY-done` ke pola staging `pkt-hid-XX-YY-done`.
8. **`rights_status`** 48 unit disamakan ke redaksi staging persis.
9. **Field liar `text`** pada 43 entri `quotation_audit` unit 7.6–8.5 dibuang (isinya duplikat `text_in_matn`, terverifikasi sama).

Tidak ada koreksi isi matn/terjemahan/syarah selain penambahan pagar intro dan catatan audit di atas.

## Keterbatasan jujur (wajib terbawa ke katalog)

- **Ini potongan pilihan berelipsis dari Muqaddimah sampai penutup, BUKAN teks utuh kitab.** Setiap unit hanya menampilkan cuplikan dari rentang alokasinya; contoh awal pun sudah berelipsis (hlm. 219–224, 230–231, 233). Menyatakan buku "selesai/utuh" tanpa kualifikasi potongan akan menyesatkan.
- **Banyak halaman Syamilah tidak dibuka paket** karena batas laju 429 dan tidak diulang: 1.6 sebagian (/29–/32), 1.7–2.6 seluruh rentang Syamilahnya, 3.1–3.9 batas halaman dari cuplikan terindeks + pembanding (IslamWeb/ibnalqayim.net/Wikisource edisi lain), dan unit-unit berikutnya umumnya hanya 1–3 halaman dibuka per rentang ±7 halaman. Audit ini **tidak membuka ulang halaman-halaman Syamilah itu** (sesuai larangan verifikasi live dan hormat batas laju); yang diverifikasi mandiri hanya penutup hlm. 593 lewat hasil pencarian teks Syamilah via turath.io. Matn rentang 429 perlu cek ulang per unit terhadap edisi acuan sebelum diklaim kata demi kata.
- Harakat pelengkapan editorial, belum ditinjau ahli independen; rujukan syarah klasik ringkas tanpa halaman cetak persis.
- Takhrij audit ini memeriksa kejujuran label di field audit, bukan takhrij ulang menyeluruh.

## Usulan teks status katalog/metadata (untuk diterapkan koordinator)

Jangan impor `entri-metadata-*.json` paket. Terapkan manual ke metadata staging:

- `fasals[1..8].status` → `"Dapat dibaca"` semua; `title_id` fasal mengikuti pola staging: HID-01 "Fasal-fasal Pengantar dan Mas'alah Pertama" (tetap), HID-02 "Mas'alah Kedua", HID-03 "Mas'alah Ketiga: Basyarah Taurat dan Injil", HID-04 "Mas'alah Keempat", HID-05 "Mas'alah Kelima", HID-06 "Mas'alah Keenam", HID-07 "Mas'alah Ketujuh", HID-08 "Sepuluh Majma' Nashrani dan Fasal Penutup" (tetap).
- `completed` → tetap `false` (potongan pilihan, bukan teks utuh), kecuali koordinator memutuskan semantik "selesai" = rentang tuntas; bila diubah, wajib disertai kualifikasi potongan di status/deskripsi.
- `status` usulan: `"Potongan pilihan berelipsis Muqaddimah dan Fasal 1.1–8.5 dapat dibaca sampai penutup kitab (hlm. cetak 593); belum teks utuh"`
- `description` usulan (menggantikan kalimat contoh pola): "…Kitab polemik abad ke-8 H: bahasa keras penulis diterjemahkan apa adanya dan dipagari syarah — kritik doktrin dan teks historis, bukan vonis, takfir, atau kebencian atas Yahudi dan Nasrani masa kini, bukan izin kekerasan atau diskriminasi, dan bukan fatwa. Yang dapat dibaca adalah potongan pilihan berelipsis terbuka dari Muqaddimah sampai fasal penutup (unit 1.1–8.5, hlm. cetak 217–593), belum teks utuh: tiap unit menampilkan cuplikan dengan lompatan [...] terbuka, dan sebagian halaman edisi acuan belum dicek ulang kata demi kata."
- Label kualitas dan lisensi tidak berubah.

## Kesimpulan

48 unit final 1.5–8.5 siap impor selektif sesudah koreksi di atas; bersama contoh terbit, kitab terbaca sebagai potongan pilihan berelipsis dari Muqaddimah sampai penutup yang terverifikasi (hlm. 593). Bukan teks utuh, dan rentang yang kena 429 masih utang cek ulang per unit.

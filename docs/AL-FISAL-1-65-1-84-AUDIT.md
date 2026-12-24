# Laporan Audit Al-Fisal Unit 1.65–1.84

Sumber: `Pustaka-Klasik-Terbuka-Al-Fisal-01.65-01.74.zip` dan `...01.75-01.84.zip` (hanya unit baru; katalog/metadata utuh paket tidak diimpor). Basis pembanding: staging `barnabas4144-fisal4564-staging` (sampai 1.64) — tidak diubah, tidak push/live. Hasil: 20 unit terkoreksi di `content/khazanah-islam/matn/al-fisal-ibnu-hazm/fis-01-65.json` … `fis-01-84.json` + `entri-metadata-01.65-01.84.json` (entri selektif saja, untuk digabung induk; status katalog belum diperbarui di sini).

## Lolos apa adanya
- Urutan tanpa celah/duplikat/pergeseran: 1.65–1.81 = jilid 1 hlm. cetak 133–166 (Syamilah /125–/158), 1.82–1.84 = jilid 2 hlm. cetak 2–7 (/159–/164), sambung persis sesudah 1.64 (131–132). Batas awal/akhir antarunit berkesinambungan; satu-satunya pengulangan 12-kata antarunit (1.77–1.78) adalah kutipan al-Ma'idah yang memang diulang penulis.
- Syarah 854–934 kata/unit (≥650), tepat 6 frasa yang semuanya persis terdapat dalam matn, 7 faedah, 4 rujukan, 3 pertanyaan refleksi, label persis "Draf AI disunting Ren, belum ditinjau ahli independen."
- `quotation_audit` 4–6 entri/unit dengan takhrij jujur (belum terverifikasi/dhaif/maudhu'/klaim polemik dinyatakan, mis. hadis Anas 1.65, Ezra 1.66/1.69/1.72, suap Paulus 1.80, Metatron 1.81); semua `text_in_matn` persis dalam matn sesudah 1 koreksi di bawah.
- Elipsis Arab dan terjemahan sejajar jumlahnya tiap unit; 1.81 tanpa elipsis penutup (akhir jilid 1) dan 1.82 basmalah jilid 2 tanpa elipsis pembuka dinyatakan dalam intro.

## Koreksi yang diterapkan (20 unit kecuali disebut)
1. Judul dinormalkan ke pola basis/generator: `Bab 1.65 — Anak lelaki langka dan ternak Goshen` … `Bab 1.84 — Septuaginta vs Masoret Kejadian` (sebelumnya "Fasal Kontradiksi Taurat/Injil — …" panjang).
2. `book`: "Al-Fisal fi al-Milal…" → "Al-Fisal"; `fasal_title_id` panjang → konstanta basis "Bab 1 — Enam Kelompok Penentang dan Bab Bukti" (fasal_number proyek tetap 1), judul fasal sebenarnya dipindah ke `source_audit.text_basis`; `rights_status` disamakan redaksi basis.
3. Pagar polemik dilengkapi tiap unit di intro: kritik doktrin historis Ibnu Hazm abad ke-5 H, bukan vonis/takfir atas komunitas Yahudi/Nasrani masa kini, bukan kebencian, bukan izin kekerasan/diskriminasi, hak warga utuh, bukan fatwa (sebelumnya takfir/abad-5H/bukan-fatwa tidak selalu ada).
4. `source_audit.text_basis` ditambah pernyataan seragam: takhrij/penilaian belum terverifikasi dinyatakan apa adanya di quotation_audit; harakat matn editorial belum ditinjau ahli independen.
5. 1.75–1.79: elipsis tengah (14/19/16/6/2 kali) kini dinyatakan terbuka di intro pembaca — potongan tidak utuh tanpa jeda (sebelumnya hanya di source_audit).
6. 1.68: intro menyebut awal potongan "هَذَا كِذْبٌ فَاحِشٌ", matn sebenarnya dibuka "قَالَ أَبُو مُحَمَّدٍ رَضِيَ اللهُ عَنْهُ هَذَا كِذْبٌ فَاحِشٌ" — intro diluruskan.
7. 1.76: elipsis pembuka [...] ditambahkan ke matn + terjemahan (source_audit mengklaim dibuka elipsis, matn tidak; intro diselaraskan).
8. 1.82: catatan internal "(tugas menyebut ±163–172)" dihapus dari source_name dan text_basis; 1.82–1.84 text_basis "kepala fasal kontradiksi Taurat" → "Injil".
9. 1.83: quotation_audit #6 `text_in_matn` "أُمُّهُ هِلَانِي" tidak persis dalam matn → "أَنَّ أُمَّهُ هِلَانِي".

## Catatan untuk induk (belum diputus di sini)
- `fasal_title_arabic` paket memakai وَتَبْدِيلُهَا sedangkan unit basis 1.45–1.64 memakai وَتَبْدِيلُهُ; dipertahankan versi paket (sesuai entri metadata), perlu keputusan samakan ke basis atau koreksi basis.
- Harakat kata demi kata, tashif/nama/angka Syamilah, dan rujukan Alkitab edisi kritis belum diverifikasi mandiri — dinyatakan dalam unit; perlu cocok cetakan fisik Khanji sebelum dianggap final.
- Validasi: unit terkoreksi dimasukkan ke salinan sementara staging, `node tools/build.mjs` (1.363 file, 84 halaman Al-Fisal) dan `node tools/validate.mjs` lulus. Staging basis tidak disentuh; penggabungan metadata/status katalog dan unggahan menunggu induk.

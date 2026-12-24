# Audit Rentang Keutamaan Amal 01.03–09.10

Sumber diaudit: 9 zip di `workspace/user/files/`
(`Pustaka-Klasik-Terbuka-Keutamaan-Amal-01.03-02.05.zip` s.d.
`-09.06-09.10.zip`; paket Contoh-Pola tidak diaudit ulang).
Staging: `frankenstein2124-barnabas58-keutamaan-staging`.
Hanya unit baru yang diimpor ke
`content/khazanah-islam/matn/keutamaan-amal/`; katalog, index, HTML,
dan `entri-metadata-*.json` paket **tidak** diimpor (format entri
metadata antar paket tidak seragam: per unit, per fasal, dan campuran —
koordinator yang mengurus katalog/index).

## Vonis

**LOLOS BERSYARAT — 85 unit baru diimpor setelah koreksi di bawah.**
Bersama contoh pola terbit (Pengantar + Tema 1.1–1.2 + 2.1–2.3), buku
kini lengkap 91 unit: Pengantar + 9 tema × 10 unit. Metadata buku
`content/khazanah-islam/books/keutamaan-amal.json` diperbarui:
semua fasal "Dapat dibaca", `completed: true`, status dan kalimat
penutup deskripsi menyatakan 91 unit selesai. Katalog/index staging
tidak diubah.

## Jumlah unit per tema (baru / total)

| Tema | Judul | Baru | Total |
|---|---|---:|---:|
| 1 | Kisah Sahabat | 8 (1.3–1.10) | 10 |
| 2 | Salat | 7 (2.4–2.10) | 10 |
| 3 | Tabligh/Dakwah | 10 | 10 |
| 4 | Dzikir | 10 | 10 |
| 5 | Al-Qur'an | 10 | 10 |
| 6 | Ramadan | 10 | 10 |
| 7 | Shalawat | 10 | 10 |
| 8 | Sedekah | 10 | 10 |
| 9 | Haji | 10 | 10 |

Nomor antar paket berkesinambungan persis (01.03–02.05, 02.06–03.05,
…, 09.06–09.10): tidak ada celah, duplikat ID, atau pergeseran nomor;
nama file, slug, `page_slug`, dan `done_key` selaras ID di semua unit.
Tidak ada judul/matn/terjemahan yang sama persis antar unit.
Tumpang tindih sumber yang disengaja dan dinyatakan terbuka:
hadis tujuh golongan Bukhari 660/Muslim 1031 utuh di 08.02 dan
potongannya di 08.09; hadis haji mabrur Bukhari 1521/Muslim 1350 di
09.02 dan disandingkan QS al-Hajj 22:32 di 09.08; Muslim 384 di
07.01–07.02; Ayat Kursi di 04.04 dan 05.04 dengan hadis berbeda.

## Hasil periksa pola (85 unit)

- Skema kunci persis sama dengan unit contoh pola, termasuk struktur
  `syarah` dan `source_audit`; label "Draf AI disunting Ren, belum
  ditinjau ahli independen." dan lisensi menunggu keputusan di semua unit.
- Tiap unit: 6 frasa syarah persis substring matn Arab, 7 faedah
  (benefits), youth_application 4, misconceptions 5, lessons 5,
  reflection 3, rujukan klasik bernama 2–4 (10 unit Tema 3.6–4.5 hanya
  2 rujukan, tetap ≥2 syarat validator; contoh pola 3–4), syarah
  801–899 kata rumus validator (minimum 650).
- Matn Arab berharakat editorial (rasio harakat/huruf 0,69–1,08),
  terjemahan Indonesia tulisan baru selaras matn; potongan hadis
  panjang (mis. Jabir 1218, Hajar Bukhari 3364) dinyatakan terbuka.
- Kedudukan hak cipta dinyatakan di intro + `source_audit.rights` tiap
  unit: bukan teks/terjemahan/seleksi/susunan *Fadhail A'mal*
  al-Kandahlawi (wafat 1982, berhak cipta); susunan proyek dari sumber
  klasik domain publik, 9 tema hanya terinspirasi.
- `quotation_audit.text_in_matn` pada paket berupa ringkasan deskriptif
  Indonesia, bukan kutipan Arab persis seperti contoh pola; dibiarkan
  apa adanya (informatif, tidak menyesatkan), dicatat sebagai
  perbedaan pola minor.

## Takhrij dan derajat (127 entri quotation_audit)

Prioritas sahih/hasan terpenuhi: 41 ayat, mayoritas hadis sahih
(muttafaq 'alaih/Bukhari/Muslim), hasan sahih at-Tirmidzi
(02.05, 03.10, 05.02, 07.06, 07.08). Yang **tidak** sahih mutlak
dilabeli apa adanya dan tidak dijadikan janji pahala:

- **Dhaif dilabeli, tidak dipakai sebagai dalil:** 02.06 ungkapan
  "syaraful mukmin qiyamul lail" (dhaif menurut banyak kritikus,
  tidak masuk matn); 09.01 riwayat az-zad wa ar-rahilah penjelas
  sabil (dhaif/diperselisihkan, bukan dalil tunggal istitha'ah).
- **Diperselisihkan, dicatat terbuka:** 01.04 keluarga Yasir
  (disahihkan al-Hakim/adz-Dzahabi, dilemahkan kritikus lain);
  02.10 lima salat Abu Dawud 425 (syadz/hasan gabungan jalur);
  05.05 cahaya Al-Kahfi Jumat (rajih mauquf menurut al-Baihaqi/
  Ibnu Katsir); 05.10 sepuluh ayat Abu Dawud 1398 (hasan menurut
  al-Arna'uth, sahih menurut al-Albani — disampaikan sebagai hasan);
  04.09 mu'aqqibat Muslim 595 (ad-Daraquthni menilai mauquf).
- **Hasan/diperselisihkan derajat:** 05.06 Al-Mulk hasan at-Tirmidzi;
  07.04 shalawat Jumat sahih menurut al-Albani dengan bahasan 'illat;
  07.05 paling dekat dengan Nabi hasan gharib, sebagian menilai
  sanadnya dhaif; 07.07 Abu Dawud 2042 isnad hasan/sahih lighairihi;
  07.10 at-Tirmidzi 3545 hasan gharib; 06.09 enam hari Syawal
  perselisihan fikih dicatat hormat.

Tidak ditemukan hadis dhaif yang diklaim sahih.

## Koreksi yang diterapkan saat impor

1. **KEA-09.04 nomor hadis keliru (wajib):** paket menulis Muslim
   1348 untuk hadis panjang Jabir; 1348 adalah hadis Aisyah tentang
   pembebasan hari Arafah. Diluruskan ke **Muslim 1218** di semua
   field (intro, terjemahan, rujukan, quotation_audit, source_audit,
   meta, source_name), selaras 09.07; koreksi dicatat di
   `source_audit.text_basis`.
2. **KEA-05.08 lafaz terpotong:** matn memotong الْبَرَرَةِ dan
   الْقُرْآنَ kedua; dipulihkan mengikuti Bukhari 4937 (termasuk
   transliterasi), dicatat di `quotation_audit.wording_note`.
3. **Judul diseragamkan ke pola contoh:** "Tema {t}.{u} — {title_id}"
   untuk 85 unit (paket: "Tema 2 Salat 4 — …", dan Tema 3 bergeser
   Tabligh/Dakwah → Dakwah di tengah rentang).
4. **Judul fasal Arab diberi harakat** menyamai metadata buku pada
   60 unit (Tema 2–5, 8, 9 seluruhnya dan separuh Tema 6–7).
5. **`source_url` kosong pada 6 unit** (03.05, 05.08, 06.04, 09.06,
   09.07, 09.10 — paket mengosongkannya jujur karena halaman Syamilah
   tidak dibuka/429; validator mewajibkan non-kosong): diisi URL yang
   diverifikasi pada audit impor 24 Desember 2026 (sunnah.com untuk
   lima hadis, halaman tafsir QS al-Baqarah 2:197 untuk 09.10),
   dicatat di `source_audit.text_basis`; `shamela_urls` tetap kosong
   jujur.
6. **Kalimat baku Riyadhus Shalihin/at-Targhib** ditambahkan ke
   `source_audit.rights` unit yang belum menyebutnya, menyamai
   koreksi contoh pola (berpandu sebagai pembanding tema/metode;
   matn dari sumber klasik yang disebut unit).

## Uji nyata

Salinan sekali pakai staging di `/tmp/kea-test2` + unit terimpor:
`node tools/build.mjs` dan `node tools/validate.mjs` **lulus**;
92 halaman `baca/keutamaan-amal*.html` terbentuk (daftar isi + 91
unit), tanpa baris "Dalam penyiapan". Staging asli: hanya 85 file
unit baru, metadata buku, dan dokumen audit ini yang berubah;
katalog/index/HTML hasil tidak disentuh (koordinator yang build).

## Belum terverifikasi / catatan kejujuran

- Harakat kata demi kata editorial, belum ditinjau ahli independen.
- Nomor/lafal sebagian unit hanya terverifikasi paket lewat hasil
  pencarian, bukan halaman matn yang dibuka — dinyatakan apa adanya
  per unit di `source_audit`; 92 URL Syamilah tercatat, 6 unit tanpa
  URL Syamilah (lihat koreksi 5).
- Rujukan syarah klasik dirujuk ringkas ber-atribusi tanpa halaman
  cetak persis; tidak ada nomor halaman karangan yang ditemukan.
- Lisensi terjemahan dan syarah tetap menunggu keputusan proyek.

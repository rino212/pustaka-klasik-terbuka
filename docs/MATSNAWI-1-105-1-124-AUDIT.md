# Audit Matsnawi 01.105–01.124 — Daftar 1 Bait 1878–2237

Audit Ren atas dua paket tranche-only (01.105–01.114 dan 01.115–01.124), diimpor
selektif unit barunya saja ke staging gabungan; katalog dan metadata utuh paket
tidak diimpor. Label kualitas persis "Draf AI disunting Ren, belum ditinjau ahli
independen." Lisensi terjemahan dan syarah menunggu keputusan proyek.

## Sambungan dan batas bait

20 unit × 18 bait berurutan, bait 1878–2237 tanpa celah, duplikat, atau
pergeseran terhadap unit 01.104 (berakhir bait 1877, bait terakhir Ganjoor
bagian 95). Unit 01.105 mulai bait 1878 «این همه گفتیم لیک اندر بسیچ» (bait
pertama bagian 96, dicek langsung di halaman Ganjoor sh96: 35 bait); unit
01.124 berakhir bait 2237 «نان دهی از بهر حق نانت دهند» (bait ke-14 bagian
109, dicek langsung di sh109: 21 bait, bait 2224–2244), sehingga unit
berikutnya mulai bait 2238. Penomoran hitungan kumulatif Ganjoor: bagian 96
bait 1878–1912, 97 bait 1913–1950, 98 bait 1951–2012, 99 bait 2013–2035, 100
bait 2036–2046, 101 bait 2047–2060, 102 bait 2061–2072, 103 bait 2073–2104,
104 bait 2105–2113, 105 bait 2114–2154, 106 bait 2155–2161, 107 bait
2162–2199, 108 bait 2200–2223, 109 bait 2224–2244. Edisi Nicholson dapat
bergeser sekitar satu bait. Elipsis terbuka enam bait bagian 29 di antara unit
01.34–01.35 tetap dinyatakan di katalog dan metadata kitab.

Catatan jujur pengambilan teks: halaman Ganjoor bagian 106 tidak menampilkan
teks pada pengambilan teks (hanya bilah alat; dicek ulang Ren 2026-12-24),
sehingga 7 baitnya (2155–2161, unit 01.120) dicocokkan lewat indeks Ganjoor
dan cermin teks yang sama (dawawin.ir dan naghma.ir) dan dinyatakan terbuka di
unit, katalog, dan metadata kitab sebagai belum tercek langsung di Ganjoor.
Bagian lain tranche ini dinyatakan paket dibuka langsung; Ren mengecek langsung
sh96 dan sh109 sebagai sampel sambungan awal dan akhir.

## Koreksi audit Ren

1. Slug per-unit: paket memakai `slug: "matsnawi-rumi"` untuk semua unit;
   diluruskan menjadi slug unit itu sendiri (`mat-01-105` … `mat-01-124`),
   pola 105 unit lama.
2. Format bait: paket memakai pemisah ` | ` pada teks Persia dan baris kosong
   antar-bait pada ketiga field; dinormalkan ke pola lama `hemistich /
   hemistich` satu baris per bait, tanpa baris kosong (arabic_vocalized,
   transliteration, indonesian masing-masing tepat 18 baris).
3. `author` dan `rights_status` disamakan pola lama (wafat 672 H/1273 M;
   "aparat, terjemahan, dan syarah modern tidak disalin").
4. `source_name` paket hanya "Ganjoor — Matsnawi Ma'nawi, Daftar 1";
   dilengkapi rincian bagian dan rentang bait per unit, pola lama.
5. `source_audit.rights` dilengkapi atribusi Ganjoor dan lisensi kompilasinya
   (CC BY-NC-SA 4.0, tidak membatasi karya domain publik di bawahnya) serta
   catatan kolasi antar-edisi belum dilakukan, pola lama.
6. Tanda baca ganda `,,`/`;,` pada syarah tranche pertama dibersihkan.
7. Takhrij diluruskan (lihat bawah), termasuk catatan takhrij eksplisit di
   makna global unit terkait agar bait tidak terbaca sebagai dalil sahih.

## Takhrij

- 01.109 nafahat: dari "diperselisihkan" menjadi **dhaif menurut as-Suyuti dan
  al-Albani**; tidak dijadikan dalil.
- 01.110 kallimini ya Humaira: **la ashla lahu menurut al-Qari** (al-Asrar
  al-Marfu'ah); tidak ditemukan sanadnya, bukan dalil.
- 01.111 arihna ya Bilal: paket terlalu hati-hati; hadis qum ya Bilal
  fa-arihna bi ash-shalah diriwayatkan Abu Dawud dan **dinilai sahih oleh
  al-Albani dan Syu'aib al-Arna'uth**; nomor edisi tetap tidak dicantumkan.
- 01.112 ana afsah/hadis bergaram: **la ashla lahu menurut Ibn Katsir**,
  penukilan serupa oleh al-Ajluni; maknanya dinilai benar, redaksinya tidak
  terbukti sabda Nabi, bukan dalil.
- 01.114 ightanimu bard ar-rabi': tetap dhaif/diperselisihkan, perlu cek ahli,
  bukan dalil kesehatan; ditambah kemiripan ucapan Ali dalam Nahj al-Balagha
  hikmah 128.
- 01.108 tuba liman ra'ani: tetap derajat dibicarakan ulama, tidak dinyatakan
  sahih pasti, ditambah catatan takhrij di makna global.
- Ayat-ayat yang disebut (antara lain QS 12:93–96, 3:49, 55:33, 2:31, 33:72,
  50:15, 7:172, 38:42, 36:82, 36:65, 50:16, 1:6) nomornya terverifikasi;
  hadis qudsi bi yasma' wa bi yubsir, laylat at-ta'ris, tiang Hannanah, dan dua
  malaikat dikenal dalam kitab sahih tanpa nomor edisi yang dikarang. Kisah
  pemain harpa tua, hujan gaib Aisyah, dan kerikil Abu Jahal dilabeli kisah
  pengajaran/perlu cek ahli, bukan fakta yang dipastikan.

## Isi dan pagar

Syarah rumus validator 903–1019 kata per unit (minimum 650), tepat 6 frasa
Arab/Persia substring persis matn, 7 faedah spesifik per unit (tidak ada
duplikat antar-unit), 4 penerapan pelajar, 5 kesalahpahaman, rujukan bernama
(Ganjoor, Al-Qur'an, Karim Zamani, Zarrinkub; cermin bagian 106 dinyatakan di
01.120). Setiap unit memuat pagar penuh: syarah bukan fatwa, Matsnawi bukan
wahyu dan tidak disamakan Al-Qur'an, fana/kasyf/wali/syathahat/hal/maqam
perbedaan ulama bukan vonis takfir, cinta dan pengantin alegoris bukan
pembenaran hubungan terlarang, sama'/musik perbedaan ulama, uzlah dan mati
alegoris bukan meninggalkan tanggung jawab, keluarga, pekerjaan, atau
pengobatan dan bukan bunuh diri, anggur alegoris bukan minuman keras, kisah
alegoris bukan fakta sejarah yang dipastikan, bukan vonis/kebencian/
kekerasan/diskriminasi masa kini, hak warga serta perlindungan perempuan,
anak, pemuda, lansia, disabilitas, dan hewan utuh, perlakuan hewan/perempuan/
perbudakan dalam kisah dikontekstualkan historis dan tidak diikuti, klaim
ilham/kasyf tidak membenarkan kekerasan dan tipu daya, baitulmal amanah
publik.

## Sumber dan hak

Matn Rumi (wafat 672 H/1273 M) domain publik. Teks Persia Ganjoor Daftar 1
bagian 96–109 dengan atribusi; field `arabic_vocalized` dipakai teks asli
Persia dan dinyatakan terbuka di tiap unit. `shamela_urls` kosong jujur karena
Maktabah Syamilah tidak memuat teks Persia Matsnawi. Terjemahan Nicholson dan
terjemahan Indonesia beredar tidak disalin atau diparafrase dekat, hanya
disebut bibliografis; terjemahan dan syarah tulisan baru proyek.

## Keterbatasan jujur

Vokalisasi Persia mengikuti Ganjoor/editorial dan belum ditinjau ahli bahasa
Persia. Kolasi bait demi bait antar-edisi belum dilakukan. Penomoran Ganjoor
dapat bergeser sekitar satu bait dari edisi Nicholson. Bagian 106 (7 bait)
belum tercek langsung di Ganjoor, hanya indeks dan cermin teks yang sama.
Nomor edisi hadis dan derajat riwayat yang dilabeli dhaif/la ashla lahu/
diperselisihkan mengikuti penilaian ulama yang disebut, belum ditinjau ahli
hadis independen. Syarah belum ditinjau ahli tasawuf independen.

## Katalog

Entri Matsnawi diperbarui: bait 1–2237, sumber Ganjoor bagian 1–109,
upload_order 93, minutes 771 (proporsional dari 648 untuk 105 unit menjadi 125
unit termasuk muqaddimah). Dante tetap 92 di staging ini; penggabungan akhir
menjadikan Dante 94.

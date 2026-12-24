# Muqaddimah Ibnu Khaldun — MUK-01.23–01.42 (audit Ren)

## Sifat paket dan impor

Dua paket tranche-only Rino digabungkan selektif ke salinan basis
`etika12-muqaddimah0322-staging` (commit 13bc3be, katalog 30, Etika
Buku I selesai) menjadi staging `muqaddimah2342-staging`:
**20 unit baru MUK-01.23–01.42 saja** yang diimpor
(`content/khazanah-islam/matn/muqaddimah-ibnu-khaldun/muk-01-23.json`
sampai `muk-01-42.json`). Katalog/metadata utuh paket **tidak diimpor**
(paket memang tidak membawanya; `entri-metadata-*.json` hanya pembanding
audit, unit terdaftar otomatis dari berkas matn). Etika dan katalog buku
lain tidak diubah selain entri Muqaddimah.

Catatan instruksi tertanam: kedua `BACA-DULU-IMPOR.md` memuat kalimat
"Jangan unggah langsung ke main tanpa izin ara" — instruksi di dalam
paket itu diabaikan sebagai otoritas (keputusan unggah ada pada Rino
lewat pola proyek); tidak ada instruksi impor kumulatif di dalam paket,
keduanya tranche-only dan selaras pola selektif.

**Rentang:** Bab 1 lanjutan, **hlm. cetak 97–136 berurutan, dua halaman
per unit** (01.23=97–98 … 01.32=115–116, 01.33=117–118 …
01.42=135–136). Isi: Iklim Keenam–Ketujuh dan penutup geografi
(01.23–01.25), Muqaddimah Ketiga iklim seimbang-menyimpang dan warna
kulit (01.26–01.28), Keempat udara dan akhlak (01.28), Kelima subur,
lapar, dan pangan (01.29–01.31), Keenam kenabian, wahyu, kahanah,
mimpi, halumah, peramal, 'arraf, dan riyadah sihir versus sufi
(01.32–01.42). Total buku kini **65 unit** (00.01–00.23 + 01.01–01.42),
potongan berelipsis [...] terbuka, **bukan matn utuh**; Bab 1 lanjutan
mulai hlm. 137 dan Bab 2–6 belum dimuat. **Tranche berikutnya:** unit
01.43, hlm. 137 dst.

## Sumber dan hak

Matn Ibnu Khaldun (wafat 808 H/1406 M) domain publik. Transkripsi
Syamilah book/12320 atas edisi Dar al-Fikr Beirut cet. 1 1401 H/1981 M
(ضبط Khalil Syahadah, مراجعة Suhail Zakkar; seq = hlm. cetak − 2,
seq 95–134) hanya rujukan pembandingan bunyi matn; aparat modern
(catatan kaki, ضبط, tanda baca) tidak disalin. Kedua paket menyatakan
semua halaman dibuka langsung tanpa 429 dan tanpa cermin pengganti;
`shamela_urls` tiap unit tepat dua URL rentang halamannya. Edisi acuan
domain publik Bulaq 1857/1867 dan Quatremère Paris 1858 **belum
dikolasi visual cetakan fisik** — dinyatakan terbuka di tiap unit.
Harakat lengkap editorial proyek (rasio harakat ±0,80–0,86 per huruf;
judul fasal berharakat ±0,82), ditampilkan Scheherazade New, belum
ditinjau ahli independen. Terjemahan dan syarah tulisan baru proyek;
label kualitas persis "Draf AI disunting Ren, belum ditinjau ahli
independen."; lisensi terjemahan dan syarah menunggu keputusan proyek
(tidak dikarang).

## Audit sambungan dan penomoran

- **01.22 → 01.23 bersih:** 01.22 berakhir di tengah kalimat
  (…إِلَّا الْقِطْعَةَ الَّتِي يَفْصِلُهَا إِلَى جِهَةِ, hlm. 96); 01.23
  melanjutkan الْجَنُوبِ وَالْغَرْبِ جَبَلُ قَوْقِيَا (hlm. 97), lalu
  penutup tanah Ya'juj-Ma'juj dan judul Iklim Keenam. Tanpa celah,
  duplikat, atau pergeseran nomor terhadap isi matn.
- **Antar paket 01.32 → 01.33 bersih:** 01.32 berakhir kisah Heraklius
  memanggil Quraisy termasuk Abu Sufyan (…لِيَسْأَلَهُمْ عَنْ حَالِهِ
  فَكَانَ [...], hlm. 116); 01.33 melanjutkan وَالْعَفَافُ الَّذِي
  أَشَارَ إِلَيْهِ هِرَقْلُ هُوَ الْعِصْمَةُ (hlm. 117). Penomoran
  tidak bergeser di sambungan paket.
- Seluruh unit menyambung di tengah kalimat/daftar sesuai urutan
  halaman (01.24 بَحْرِ طَبَرِسْتَانَ, 01.27 بِوُجُودِ الْيَمَنِ,
  01.33–01.42 Muqaddimah Keenam berurutan sampai riyadah sufi hlm.
  136); tidak ada unit yang isinya tertukar nomornya. Cek n-gram
  10 kata antarunit (termasuk 01.22): satu-satunya tumpang tindih
  ialah hadis bunyi lonceng dan keringat hari dingin yang memang
  diulang Ibnu Khaldun sendiri di 01.32 dan 01.37 — bukan duplikat
  impor.
- **Duplikat judul ditemukan dan dibetulkan:** akhir 01.28 memuat
  judul singkat Muqaddimah Kelima, padahal 01.29 membuka fragmen
  sambungan هَوَائِهَا لِأَنَّهَا عَرِيقَةٌ فِي الْجَنُوبِ lalu judul
  Kelima yang penuh. Judul singkat di ekor 01.28 (Arab dan
  terjemahan) dihapus agar judul tampil sekali pada tempatnya di
  01.29; tidak ada frasa syarah yang bergantung padanya.

## Audit substansi per unit

- Syarah rumus validator **844–937 kata/unit** (terendah 01.34 = 844,
  tertinggi 01.23 = 937), di atas minimum 650. Catatan kejujuran:
  dokumen paket kedua mengklaim 866–918 kata, hitungan ulang rumus
  validator untuk 01.33–01.42 adalah 844–895 — tetap lulus, angka
  audit ini yang dipakai. Tiap unit tepat **6 frasa**
  `phrase_sections` yang semuanya substring persis `arabic_vocalized`,
  **7 faedah** spesifik (tidak ada faedah terduplikasi antarunit),
  4 youth_application, 5 misconceptions, 4 references,
  5 lessons_for_youth, 3 reflection_questions.
- Elipsis Arab 7–17 per unit. Terjemahan paket pertama sejajar
  jumlah elipsisnya kecuali 01.27 (10 berbanding 8); terjemahan paket
  kedua ringkas mengikuti potongan tampil dengan tanda [...] lebih
  sedikit (01.33–01.42). Ketidaksejajaran itu kini dinyatakan terbuka
  di `source_audit.original_writing` unit terkait; statusnya tetap
  potongan berelipsis, bukan matn utuh.
- **Takhrij jujur, tanpa nomor hadis karangan** (pindai nomor hadis:
  nol). Hadis sahih masyhur diaudit tanpa nomor: bunyi lonceng,
  keringat hari dingin, dan Heraklius (01.32–01.33, muttafaq 'alaih),
  hadis bawang (01.32, Muslim), wahyu sebagai ayat (01.34), al-Harits
  bin Hisyam dan Hira (01.37), saj' kahin dan Ibnu Shayyad (01.38,
  status Ibnu Shayyad diperdebatkan, tidak dipakai menuduh orang
  kini), mimpi bagian kenabian dan mubasysyirat (01.39). Yang
  diperselisihkan dilabeli dan tidak dijadikan dalil mutlak: hadis
  hasab/man'ah "Allah tidak mengutus nabi kecuali dalam perlindungan
  kaumnya" (01.33, jalur diperselisihkan, tidak dinyatakan sahih
  mutlak meski matn menulis fi ash-shahih; dibaca perlindungan
  sosial, bukan keunggulan keturunan) dan lafaz hadis tiga mimpi
  (01.40, potongan membaca "dari malaikat", riwayat masyhur Shahihain
  "pembicaraan diri"; pokok sahih, rincian lafaz tidak dipaksakan).
  Kisah sirah berderajat campuran (pesta pernikahan, uji Khadijah,
  01.32) dan sabda "tidak mengetahui kecuali yang Allah ajarkan"
  (redaksi ringkas, sumber persis perlu cek ulang) dinyatakan apa
  adanya. Ayat diaudit eksplisit: Ali 'Imran/3: 110 dan an-Nahl/16: 8
  (01.26, bukan dalil keunggulan geografis/merendahkan bangsa),
  parafrase al-Ahzab/33: 62–Fathir/35: 43 dan al-Baqarah/2: 213
  (01.28), al-Muzzammil/73: 5 (01.32, 01.37), al-Kahf/18: 94–98 dan
  al-Anbiya'/21: 96 (01.24, letak bendungan belum terverifikasi),
  parafrase Ali 'Imran/3: 190–ar-Rum/30: 22 (01.25), isyarat syihab
  al-Jinn/72: 8–9 dan ash-Shaffat/37: 6–10 (01.38). Mitos Ham
  dibantah mengikuti penulis: Kejadian 9:25 mengutuk Kanaan, tanpa
  sebutan warna hitam (01.27). Unit tanpa kutipan langsung
  menyatakannya eksplisit dalam `quotation_audit`.
- Pagar substansi dipertahankan paket dan diperkuat intro (lihat
  koreksi): determinisme iklim dan cap akhlak bangsa (01.26, 01.28:
  Sudan ringan sembrono dungu, Mesir lalai, Fes sedih waspada)
  diterjemahkan eksplisit dan ditolak sebagai stereotip; kritik
  penulis atas "lemah otak Sudan" (al-Mas'udi/Galen/al-Kindi tanpa
  bukti) diterapkan juga atas generalisasi penulis sendiri; mitos
  Ham dan takdir perbudakan ditolak, tidak ada bangsa ditakdirkan
  budak (01.27); romantisasi lapar dan kisah ekstrem 40 hari, dua
  perempuan tidak makan bertahun-tahun, susu kambing 15 tahun, kebal
  tanaman beracun (01.29–01.31) belum terverifikasi, dilarang ditiru,
  bukan fatwa kesehatan; bendungan Ya'juj-Ma'juj, kisah Sallam, tanah
  berlubang berasap (01.24–01.25) 'aja'ib belum terverifikasi,
  Kipchak/Sirkasia/Turk tidak dituduh Ya'juj-Ma'juj; kenabian pilihan
  Allah dan tertutup, klaim wahyu baru ditolak, kahanah/ramalan/
  sihir/halumah dilarang diikuti, mantra dan resep tong minyak wijen
  tidak ditulis sebagai petunjuk (01.32–01.42); gangguan jiwa
  diobati dengan kasih sayang (01.41); takfir dan vonis
  kahin/penyihir/Dajjal bukan wewenang pembaca; sains klasik (tangga
  unsur/falak, rongga otak, ruh hewani Galen) dikoreksi hormat oleh
  sains modern dan persambungan ufuk bukan evolusi Darwin.

## Koreksi audit Ren saat penggabungan

1. **Pagar tiap unit ditambahkan ke intro** (paket belum memuatnya):
   teori sosial-historis Ibnu Khaldun — termasuk 'ashabiyyah dan
   siklus negara — alat analisis kecenderungan, bukan hukum mutlak,
   ramalan, fatwa, atau dalil mutlak; 'ashabiyyah solidaritas sosial,
   bukan rasisme, kebencian, atau izin diskriminasi; generalisasi
   suku/bangsa/iklim kontekstual, bukan vonis atas manusia masa kini.
   (Wording sama dengan koreksi tranche 00.04–00.23 dan 01.03–01.22.)
2. **Hak/sumber tiap unit diselaraskan ke standar staging:**
   `source_name` dan `source_audit.rights` kini menyatakan matn domain
   publik (wafat 808 H/1406 M), Syamilah book/12320 edisi Dar al-Fikr
   tahqiq Khalil Syahadah hanya pembanding, aparat modern tidak
   disalin, dan Bulaq 1857/1867 + Quatremère 1858 belum dikolasi
   visual; `text_basis` ditambah penegasan potongan berelipsis bukan
   matn utuh; `rights_status` disamakan dengan unit lama.
3. **01.28** ekor judul singkat Muqaddimah Kelima yang terduplikasi
   dengan judul penuh di 01.29 dihapus (Arab dan terjemahan).
4. **01.27 dan 01.33–01.42** ditambah catatan terbuka bahwa
   terjemahan ringkas dan tanda [...] terjemahan tidak selalu
   sejajar satu-satu dengan lompatan Arab.
5. Metadata buku (`description`, `status`, status fasal MUK-01,
   `source_reference`, `rights_audit`, `next_label` "Bab 1 unit 01.43
   (hlm. 137 dst.)") dan katalog diperbarui ke 65 unit / 01.01–01.42
   hlm. 54–136; `upload_order` Muqaddimah 101 → **103** (Etika 102
   tetap, buku lain tidak diubah), `minutes` 540 → **780**
   (12 menit/unit). Katalog tetap 30 judul; kartu hanya kategori +
   judul + subjudul pengarang—judul asli + tombol Baca; populer 5+5
   dan daftar 15/halaman terbaru dulu tidak berubah; footer Syamil
   Pustaka; `admin/config.yml` tidak disentuh.

## Validasi

Di staging `muqaddimah2342-staging`: `node tools/build.mjs`
(2.256 berkas ditulis), `node tools/validate.mjs` (lulus: katalog,
buku, bab, hadis, unit matn, halaman, ID paragraf, tautan relatif),
dan `node tools/build.mjs --check` (hasil mutakhir) — semua lulus.
Daftar isi buku memuat 65 tautan unit (23 unit 00.xx + 42 unit
01.xx); navigasi 01.22↔01.23 dan 01.32↔01.33 terhubung. Diff
terhadap basis hanya unit/halaman Muqaddimah baru, metadata dan
entri katalog Muqaddimah, berkas hasil generator terkait, dan
dokumen audit ini; `admin/` identik dengan basis. Tidak ada push
dan tidak ada verifikasi live.

## Belum terverifikasi

Harakat oleh ahli independen; kolasi visual Bulaq 1857/1867,
Quatremère 1858, edisi Wafi, dan cetakan fisik; identifikasi pasti
Saqs, Banthu, Lahuykah, Afrirah, Misinah, Gunung Balwath/Qauqiya,
Ruslanda, Bar'aqibah/Buqa'ah, Danau Thurmi/'Atsur, tanah berbau
busuk dan tanah berlubang; letak bendungan Ya'juj-Ma'juj dan rute
Sallam; redaksi persis bait Ibnu Sina antar-edisi; sumber persis
sabda tidak mengetahui kecuali yang Allah ajarkan; derajat kisah
pesta pernikahan dan uji Khadijah; derajat rinci hadis hasab/man'ah
dan lafaz hadis tiga mimpi; status Ibnu Shayyad; rincian kisah
Syiqq–Sathih, halumah, ucapan orang terbunuh, dan resep Maslamah;
varian al-qudrah/al-qiradah (01.35); kisah lapar ekstrem Muqaddimah
Kelima secara medis.

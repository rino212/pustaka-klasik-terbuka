# Muqaddimah Ibnu Khaldun — MUK-01.03–01.22 (audit Ren)

## Sifat paket dan impor

Dua paket tranche-only digabungkan selektif ke salinan basis
`danteselesai-etikacontoh-muqaddimah0423-staging` (commit 34ca146):
**20 unit baru MUK-01.03–01.22 saja** yang diimpor
(`content/khazanah-islam/matn/muqaddimah-ibnu-khaldun/muk-01-03.json`
sampai `muk-01-22.json`). Katalog/metadata utuh paket **tidak diimpor**
(paket memang tidak membawanya; hanya `entri-metadata-*.json` yang tidak
dipakai generator — unit terdaftar otomatis dari berkas matn, entri itu
hanya dipakai sebagai pembanding audit). Metadata buku di staging hanya
diperbarui entri status/range terbaru.

**Rentang:** Bab 1 lanjutan, **hlm. cetak 57–96 berurutan, dua halaman
per unit** (01.03=57–58 … 01.22=95–96), menyambung 01.01 hlm. 54–55 dan
01.02 hlm. 55–56. Isi: Muqaddimah Kedua (bagian bumi yang dihuni, laut,
sungai, tujuh iklim), Takmilahnya (utara lebih makmur daripada selatan),
rincian geografi, Iklim Pertama–Keempat, dan awal Iklim Kelima. Total
buku kini **45 unit** (00.01–00.23 + 01.01–01.22), potongan berelipsis
[...] terbuka, **bukan matn utuh**; Bab 1 lanjutan mulai hlm. 97 dan
Bab 2–6 belum dimuat. **Tranche berikutnya:** hlm. 97 dst.

## Sumber dan hak

Matn Ibnu Khaldun (wafat 808 H/1406 M) domain publik. Transkripsi
Syamilah book/12320 atas edisi Dar al-Fikr Beirut cet. 1 1401 H/1981 M
(ضبط Khalil Syahadah, مراجعة Suhail Zakkar; seq = hlm. cetak − 2,
seq 55–94) hanya rujukan pembandingan bunyi matn; aparat modern
(catatan kaki, ضبط, tanda baca) tidak disalin. Kedua paket menyatakan
semua halaman dibuka langsung tanpa 429 dan tanpa cermin pengganti;
`shamela_urls` tiap unit tepat dua URL rentang halamannya. Edisi acuan
domain publik Bulaq 1857/1867 dan Quatremère Paris 1858 **belum
dikolasi visual cetakan fisik** — dinyatakan terbuka di tiap unit.
Harakat lengkap editorial proyek (rasio harakat ±0,81–0,87 per huruf),
ditampilkan Scheherazade New, belum ditinjau ahli independen.
Terjemahan dan syarah tulisan baru proyek; label kualitas persis
"Draf AI disunting Ren, belum ditinjau ahli independen."; lisensi
terjemahan dan syarah menunggu keputusan proyek (tidak dikarang).

## Audit sambungan dan penomoran

- **01.02 → 01.03 bersih:** 01.02 berakhir penutup Muqaddimah Pertama
  (…وَاللَّهُ وَلِيُّ التَّوْفِيقِ وَالْهِدَايَةِ, hlm. 56); 01.03 membuka
  judul الْمُقَدِّمَةُ الثَّانِيَةُ (hlm. 57). Tidak ada celah/duplikat.
- **Antar paket 01.12 → 01.13 bersih:** 01.12 berakhir daftar kota
  Ifriqiyah (…وَعَلَى سَمْتِ هَذِهِ الْبِلَادِ [...], hlm. 76); 01.13
  melanjutkan كُلُّهَا شَرْقًا بَلَدُ طَرَابُلُسَ (hlm. 77). Penomoran
  tidak bergeser di sambungan paket.
- Seluruh unit berikutnya menyambung di tengah kalimat/daftar
  geografis sesuai urutan halaman; tidak ditemukan segmen Arab
  terduplikasi antarunit (cek segmen ≥8 kata dan n-gram 10 kata: nol
  tumpang tindih) dan tidak ada unit yang isinya tertukar nomornya.
- Judul Muqaddimah Kedua tercetak menyebut al-asyjar (pepohonan); isi
  bab tentang lautan dan bacaan naskah Paris al-bihar dicatat di intro
  01.03 tanpa menyalin catatan kaki editor. Nama raja Sisilia penerima
  kitab al-Idrisi terbaca Zakhar/Rujar; yang dimaksud Roger II,
  dipertahankan dan dikoreksi dalam syarah (01.03, 01.08).

## Audit substansi per unit

- Syarah rumus validator **853–987 kata/unit** (01.03 tertinggi 987;
  selebihnya 853–902), di atas minimum 650. Tiap unit tepat **6 frasa**
  `phrase_sections` yang semuanya substring persis `arabic_vocalized`,
  **7 faedah** (benefits), 4 youth_application, 5 misconceptions,
  4 references, 5 lessons_for_youth, 3 reflection_questions.
- Jumlah elipsis [...] Arab dan terjemahan selalu sama per unit
  (1–18), terjemahan mengikuti potongan tampil.
- **Takhrij:** tidak ada hadis Nabi yang dikutip langsung dalam
  20 unit ini, jadi tidak ada derajat dhaif/sahih yang perlu dilabeli
  dan tidak ada nomor hadis karangan. Satu-satunya rujukan Qur'an
  eksplisit ialah pengembaraan Bani Israil empat puluh tahun (01.13,
  al-Ma'idah/5: 26, rujukan surah ditambahkan editorial dalam audit,
  lokasi at-Tih dinyatakan diperdebatkan); Ya'juj-Ma'juj (01.19, 01.22)
  dikaitkan al-Kahf/18: 94–98 sebagai penempatan legendaris tepi peta,
  bukan lokasi terverifikasi dan bukan tuduhan atas bangsa Turk.
  Syair Imru' al-Qays hanya disebut tanpa bait (01.04, bait tidak
  dikarang); frasa penutup "Allah dan Rasul-Nya lebih mengetahui"
  (01.12) bukan hadis dan tidak diberi nomor. Unit tanpa kutipan
  langsung menyatakannya eksplisit dalam `quotation_audit`.
- Perbudakan disebut eksplisit tanpa samaran dan tidak dibenarkan:
  tawanan Kepulauan Abadi dijual kapal Franka (01.08–01.09), Lamlam
  diserang-ditawan-dijual kepada pedagang (01.09), budak Majusi dijual
  Muslim Turk tepi Jaihun (01.15). Dehumanisasi manusia selatan dan
  determinisme iklim ditolak tegas; label kafir/Majusi/berhala bahasa
  zamannya, bukan izin kekerasan/vonis, takfir bukan wewenang pembaca.
  Benteng Hasyisyin (01.17) tanpa romantisasi dan tanpa vonis atas
  Isma'ili masa kini; Roma/Paus/Santiago (01.20) dicatat hormat;
  Utsmani awal beribu kota Bursa dan Konstantinopel masih Bizantium
  (01.21, kata azhunnu dipertahankan, bukan ramalan 1453).
- Geografi lama dikoreksi hormat dan angka diaudit jujur: belahan
  selatan/tropis berhuni luas, Nil–Niger terpisah, Gunung Bulan
  legenda, Peloponnesus bukan pulau (01.16), Eufrat–Tigris (01.18),
  Syr Darya–Amu Darya (01.19), selat Gibraltar dua belas mil (01.16),
  keliling Sisilia tujuh ratus mil berpenanda yuqal (01.17), Danau
  Aral tiga ratus mil dan 'Ar'un empat ratus mil belum pasti (01.22),
  Pulau Yaqut (01.15) dan sungai Roma berlempeng tembaga (01.20)
  kisah 'aja'ib belum terverifikasi. Identifikasi nama tempat yang
  tidak pasti (Waqwaq, Qamar, Sailan, Khanku, Katim/Kanem, dll.)
  dicatat terbuka, tidak dipaksakan.

## Koreksi audit Ren saat penggabungan

1. **Pagar tiap unit ditambahkan ke intro** (paket belum memuatnya):
   teori sosial-historis Ibnu Khaldun — termasuk 'ashabiyyah dan siklus
   negara — alat analisis kecenderungan, bukan hukum mutlak, ramalan,
   fatwa, atau dalil mutlak; 'ashabiyyah solidaritas sosial, bukan
   rasisme, kebencian, atau izin diskriminasi; generalisasi
   suku/bangsa/iklim kontekstual, bukan vonis atas manusia masa kini.
   (Wording sama dengan koreksi tranche 00.04–00.23.)
2. **Hak/sumber tiap unit diselaraskan ke standar staging:**
   `source_name` dan `source_audit.rights` kini menyatakan matn domain
   publik (wafat 808 H/1406 M), Syamilah book/12320 edisi Dar al-Fikr
   tahqiq Khalil Syahadah hanya pembanding, aparat modern tidak
   disalin, dan Bulaq 1857/1867 + Quatremère 1858 belum dikolasi
   visual; `text_basis` ditambah penegasan potongan berelipsis bukan
   matn utuh; `rights_status` disamakan dengan unit lama.
3. **01.09** ditambah entri `quotation_audit` eksplisit ketiadaan
   ayat/hadis langsung (satu-satunya unit yang belum menyatakannya).
4. Metadata buku (`description`, `status`, status fasal MUK-01,
   `source_reference`, `rights_audit`) dan katalog diperbarui ke
   45 unit / 01.01–01.22 hlm. 54–96; `upload_order` Muqaddimah
   98 → **101** (buku lain tidak diubah; Etika 100 tetap, akan naik
   102 di pekerjaan paralel), `minutes` 300 → **540** (12 menit/unit).
   Katalog tetap 30 judul; kartu hanya kategori + judul + subjudul
   pengarang—judul asli + tombol Baca; populer 5+5 dan daftar
   15/halaman terbaru dulu tidak berubah; footer Syamil Pustaka;
   `admin/config.yml` base_url Worker aktif tidak disentuh
   (identik dengan basis, tanpa regresi placeholder).

## Validasi

Di staging `muqaddimah0322-staging`:
`node tools/build.mjs` (2.224 berkas ditulis),
`node tools/validate.mjs` (lulus: katalog, buku, bab, hadis, unit
matn, halaman, ID paragraf, tautan relatif), dan
`node tools/build.mjs --check` (hasil mutakhir) — semua lulus.
Daftar isi buku memuat 45 tautan unit; navigasi 01.02↔01.03 dan
01.21↔01.22 terhubung. Tidak ada push dan tidak ada verifikasi live.

## Belum terverifikasi

Harakat oleh ahli independen; kolasi visual Bulaq 1857/1867,
Quatremère 1858, edisi Wafi, dan cetakan fisik; identifikasi pasti
Waqwaq, Pulau Qamar/Yaqut, Sailan, Khanku, Katim/Kanem, Danau 'Ar'un,
Gunung Marghar/Qauqiya, dan nama tempat kecil lain; risalah persis
Ibnu Rusyd tentang kemoderatan khatulistiwa; bait Imru' al-Qays yang
dimaksud; rincian laporan tawanan Kepulauan Abadi dan Lamlam dari
sisi masyarakatnya sendiri; lokasi bendungan Ya'juj-Ma'juj.

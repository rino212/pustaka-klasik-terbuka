# Audit Qashash al-Anbiya — Paket 02.01–08.05 (enam tranche)

Audit 2026-12-24 atas enam ZIP di `~/workspace/user/files/`:
`02.01-04.02`, `04.03-05.06`, `05.07-06.03`, `06.04-07.09`,
`07.10-07.19`, `07.20-08.05`. Ekstraksi dilakukan aman lewat sandbox
(penolakan path traversal/symlink/file besar) ke `/tmp/qashash-audit-a-raw/`.
Basis pola: `~/workspace/projects/barnabas912-qashash-staging`
(Qashash 01.01–01.05 potongan berlabel, Ibnu Katsir, tahqiq Musthafa
Abd al-Wahid, Syamilah 932 sebagai pembanding, catatan pentahqiq tidak
disalin, syarah ≥650 kata, 6 frasa persis dalam matn, 7 faedah, label
"Draf AI disunting Ren", Israiliyat/takhrij jujur).

**Vonis: LULUS BERSYARAT untuk impor selektif.** 60 unit baru terkoreksi
ditulis ke `content/khazanah-islam/matn/qashash-al-anbiya-ibnu-katsir/`
di folder ini. Katalog, metadata buku utuh, `entri-metadata-*.json`,
docs, dan BACA-DULU paket asal **tidak diimpor**. Tidak ada push dan
tidak ada verifikasi live.

Syarat sebelum terbit (belum tuntas dalam audit ini):

1. Cek ulang halaman Syamilah 932 **per unit** (lihat bagian Syamilah).
2. Metadata buku/fasals di staging diperbarui induk penggabung mengikuti
   penomoran baru di bawah, tanpa menimpa koreksi contoh pola.
3. Celah isi yang dicatat di bawah dinyatakan terbuka di status/deskripsi,
   atau diisi lebih dulu; jangan sebut babak mana pun lengkap.
4. Generator + validator staging dijalankan sesudah penggabungan
   (di sini hanya logika validator matn yang direplikasi lokal).

## Pergeseran penomoran — koreksi terbesar

Paket asal memakai peta babak lama yang sudah dikoreksi pada audit contoh
pola: Luth menjadi Babak 6 tersendiri, lalu Ismail–Yusuf–Ayyub–Syu'aib
digabung dalam Babak 7, dan Syu'aib ditaruh sesudah Ayyub padahal dalam
edisi acuan Syu'aib berada sesudah Luth (j1 hlm. 272–289) dan sebelum
bab dzurriyah Ibrahim (hlm. 291). Unit diimpor dengan penomoran ulang
mengikuti peta staging:

| Paket asal | Hasil audit | Isi |
|---|---|---|
| 02.01–02.02 | 02.01–02.02 | Idris (2) |
| 03.01–03.06 | 03.01–03.06 | Nuh (6) |
| 04.01–04.06 | 04.01–04.06 | Hud dan Shalih (6) |
| 05.01–05.13 | 05.01–05.13 | Ibrahim (13) |
| 06.01–06.04 | **05.14–05.17** | Luth masuk rangkaian Ibrahim |
| 07.22–07.24 | **05.18–05.20** | Syu'aib sesudah Luth, sesuai urutan edisi |
| 07.01–07.18 | **06.01–06.18** | Dzurriyah Ibrahim: Ismail, Ishaq, Ya'qub, Yusuf |
| 07.19–07.21 | **07.01–07.03** | Ayyub membuka Babak 7 |
| 08.01–08.05 | 08.01–08.05 | Musa awal (5) |

Total tetap 60 unit, tanpa celah nomor dan tanpa ID ganda dalam rentang
ini (Babak 2: 2, Babak 3: 6, Babak 4: 6, Babak 5: 20, Babak 6: 18,
Babak 7: 3, Babak 8: 5). `id`, `slug`, `page_slug`, `done_key`,
`fasal_number`, `unit_number`, judul babak Arab/Indonesia, dan rujukan
internal lama (mis. "unit 19", "Babak 6", "QAS-07.09") disesuaikan;
asal-usul nomor lama dicatat di `source_audit.text_basis` tiap unit yang
bergeser. Judul unit dinormalkan menjadi "Unit N — …" (sebelumnya
campuran "Kisah N", "Yusuf N", "Ayyub N", "Unit 20").

Catatan judul Babak 7: metadata staging berbunyi "Umat yang dibinasakan,
Ayyub, dan Yunus", tetapi dalam edisi Ayyub mendahului bab
*man uhliku bi-'ammah* dan Yunus. Judul babak pada unit mengikuti
metadata staging agar tidak bertabrakan; induk penggabung sebaiknya
menyelaraskan urutan judul itu saat unit umat/Yunus masuk.

## Yang terverifikasi baik

- Struktur field sama persis dengan unit contoh pola; tidak ada field
  wajib kosong, placeholder, atau unit lama/katalog ikut terbawa.
- Syarah hitungan validator staging (makna global + 6 frasa + 7 faedah +
  penerapan pelajar + kesalahpahaman): **703–928 kata**, semua di atas
  minimum 650. Angka syarah di docs paket asal (klaim 800–950) lebih
  tinggi dari hitungan validator dan tidak dipakai.
- Frasa syarah **6/6 persis** terdapat dalam `arabic_vocalized` di semua
  60 unit; faedah 7, penerapan pelajar muda 4, kesalahpahaman 5,
  pelajaran 5, pertanyaan refleksi 3, rujukan 2–3 per unit.
- Harakat nyaris penuh. Yang polos hanya label surah pada sebagian unit
  tranche 04.03–05.06 dan sejenisnya; sudah diharakati dalam salinan
  audit (mis. `[الْأَعْرَافِ:`, `[هُودٍ:`, `[طٰه:`, `[صٰ:`), termasuk
  `طٰسٓمٓ` pembuka al-Qashash dan pembuangan tatweel lepas. Harakat kata
  demi kata tetap belum ditinjau ahli.
- Label kualitas "Draf AI disunting Ren, belum ditinjau ahli independen."
  dan lisensi menunggu keputusan: benar di semua unit, tidak dikarang.
- Kedudukan edisi benar dan konsisten: *Qashash al-Anbiya* adalah bagian
  yang disarikan (mustalla) pentahqiq dari *al-Bidayah wa an-Nihayah*,
  tahqiq Musthafa Abd al-Wahid, Dar at-Ta'lif Kairo cetakan pertama
  1388 H/1968 M, Syamilah book/932 sebagai pembanding; pengantar dan
  catatan kaki pentahqiq tidak disalin.
- Penandaan Israiliyat/atsar pada umumnya jujur dan menjadi kekuatan
  paket: nama/umur/lokasi yang tidak disebut Al-Qur'an dilabeli
  riwayat, berita Wahb tentang Ayyub ditandai Ibnu Katsir sendiri,
  rincian penyakit Ayyub bukan diagnosis medis, nama Zulaikha dan
  sejenisnya bukan nash, favoritisme Ishaq dan daftar asbath kabar
  Ahlul Kitab, pagar kekerasan seksual/anak/perbudakan/kekerasan
  rumah tangga dinyatakan terbuka.

## Koreksi substansi yang diterapkan

1. **Status semua unit** "Dapat dibaca" → "Dapat dibaca (potongan
   pilihan, belum lengkap)", mengikuti contoh pola. Matn memang
   potongan berelipsis (163 elipsis `[...]` dalam 60 unit), bukan teks
   utuh bab.
2. **Awalan "Terjemahan baru:"** dibuang dari `indonesian` semua unit
   (bukan isi matn), sama seperti koreksi contoh pola.
3. **Parafrase Arab dikeluarkan dari field matn** pada dua unit:
   - 05.09 (dzabih): ringkasan perselisihan Ismail/Ishaq semula tertulis
     sebagai teks Arab di `arabic_vocalized`. Kini matn hanya nash
     QS ash-Shaffat 37:99–112 + `[...]`; perselisihan diringkas hanya di
     intro/syarah, hormat kepada perbedaan salaf, tanpa vonis — sesuai
     catatan Rino. Ibnu Katsir menguatkan Ismail (dibahas lagi pada
     06.01), sebagian salaf memilih Ishaq, Al-Qur'an tidak menyebut nama.
   - 05.11 (empat burung): parafrase penjelasan dikeluarkan; matn hanya
     nash QS al-Baqarah 2:260 + `[...]`.
4. **Duplikasi Ayyub dipangkas.** Unit Ayyub pertama paket asal
   mengulang persis paragraf kekayaan–kehilangan–penyakit–kesetiaan
   istri yang dimuat utuh pada unit berikutnya (tumpang tindih ±95 kata)
   dan ayat yang diulang unit penutup. Paragraf narasi itu dipangkas;
   unit 07.01 kini ayat pembuka + hadis ujian para nabi + penandaan
   berita Wahb, judul disesuaikan. Pengulangan ayat pada 07.03
   dinyatakan sebagai nash penjelasan, bukan disembunyikan.
   Intro 07.02 yang keliru menyebut "unit 19 memuat nasab" dibetulkan:
   nasab Ayyub tidak dimuat dalam potongan ini.
5. **Duplikasi Luth dinyatakan terbuka.** Unit 05.17 mengulang
   QS Hud 81–83 dari dua unit sebelumnya; intro kini menyebut
   pengulangan pengumpulan ayat itu dan tambahan barunya
   (QS al-Qamar 37–40).
6. **Takhrij diluruskan pada titik yang meleset:**
   - 07.02: hadis "manusia paling berat ujiannya para nabi" semula
     dilabeli "Sahih" di awal kalimat audit kutipan; dibetulkan menjadi
     hasan sahih at-Tirmidzi 2398 dari Sa'd, bukan Bukhari–Muslim,
     penyebutan "sahih" Ibnu Katsir dipahami longgar.
   - 08.04: "Musa menunaikan masa yang lebih sempurna" adalah atsar
     Ibnu Abbas dalam Shahih al-Bukhari (kitab asy-syahadat), bukan
     lafaz marfu' tersendiri yang menetapkan sepuluh tahun.
   - 03.01: hadis sepuluh qurun Abu Umamah dinyatakan sesuai syarat
     Muslim menurut Ibnu Katsir dan dalam Shahih Ibnu Hibban; atsar
     Ibnu Abbas sahih mawquf; makna qurun tetap diperselisihkan.
   - Titik lain yang diperiksa dan dipertahankan: hadis garis pasir
     Muslim 537 (penunjukan kepada Idris hanya pendapat), Isra langit
     keempat Bukhari 3342/Muslim 162, syafaat Bukhari 4712/Muslim 194,
     berhala kaum Nuh Bukhari 4920 (atsar Ibnu Abbas), Sam–Ham–Yafits
     at-Tirmidzi diperselisihkan, wasiat Nuh sahih sanadnya menurut
     Ibnu Katsir, empat nabi Arab jalur Ibrahim bin Hisyam sangat lemah,
     al-Hijr Bukhari 3378–3381/Muslim 2980–2981, tiga ungkapan Ibrahim
     Bukhari 3358/Muslim 2371 sebagai ma'ridh, hasbunallah Bukhari 4563,
     nama bintang mimpi Yusuf dhaif/maudhu', hadis menyalahkan kata
     *udzkurni 'inda rabbik* munkar menurut Ibnu Katsir, belalang emas
     Ayyub sahih al-Bukhari, hadis Madyan/Ashabul Aikah dua umat gharib
     dan lebih mirip perkataan Abdullah bin Amr. Ini pemeriksaan titik,
     bukan takhrij ulang menyeluruh atas setiap riwayat.
7. Typo "Dipelisihkan" → "Diperselisihkan" (4 tempat).
8. Setiap unit diberi catatan audit di `source_audit.shamela_role`:
   potongan pilihan berelipsis, halaman Syamilah wajib dicek ulang,
   verifikasi tidak diklaim penuh, catatan pentahqiq tidak disalin.

## Syamilah dan batas laju — dicatat jujur, tidak diklaim penuh

Sebagian halaman paket asal terkena **429 (batas laju)** dan sebagian
URL Syamilah diturunkan dari offset cetak (j1: Syamilah = cetak + 17;
j2: + 414), bukan dibuka langsung. Rinciannya menurut docs paket asal:

- 02.01–04.02 (10 unit): `shamela_urls` kosong jujur; teks dari cuplikan
  terindeks/cermin edisi sama dan pembanding al-Bidayah/Tafsir.
  Docs menyebut `source_url` dikosongkan, padahal isinya akar
  `https://shamela.ws/book/932` — akar buku itu dipertahankan, bukan
  halaman persis.
- 04.03–05.06: hanya /180 (04.06), /204 (05.05), /208 (05.06) yang
  dinyatakan berhasil dibuka; 04.03–04.05 dan 05.01–05.04
  `shamela_urls` kosong dan rentang cetaknya perkiraan urutan bab.
- 05.07–06.03 paket asal: halaman mawlid Ismail/Hajar, mawlid Ishaq,
  bina' al-bait, tsana', wafat Ibrahim dinyatakan dibuka; dzabih, empat
  burung, sifat, dan rangkaian Luth belum terverifikasi persis.
- 06.04–07.09 paket asal: hanya akar buku, /308, /309, /314, /323 yang
  dinyatakan dibuka langsung; unit lain URL-nya jangkar/akar saja.
- 07.10–08.05 paket asal: URL persis sebagian besar turunan offset dan
  cuplikan cermin; docs sendiri meminta cek langsung sebelum unggah.

Audit ini **tidak menghantam Syamilah lagi** untuk menghindari batas
laju berulang. Konsekuensinya tegas: lafaz dan nomor halaman cetak
belum terverifikasi penuh per unit dan **wajib dicek ulang satu per satu
ke Syamilah 932 sebelum terbit**, terutama unit ber-`shamela_urls`
kosong, unit Luth/Syu'aib, dan Ayyub (di bawah). Jangan mengisi URL
dari tebakan pola nomor.

**Pergeseran halaman Ayyub/Yusuf:** tranche Yusuf–Ayyub 1 memperkirakan
Ayyub pada cetak j1 hlm. 351–354 (URL turunan), sedangkan tranche
berikutnya menempatkan Ayyub pada hlm. 361–368 dengan ayat pada
361–362. Selisih ±10 halaman ini belum terpecahkan; bisa berarti akhir
Yusuf/wafatnya belum termuat, atau awal Ayyub (nasab dan sebagainya)
belum termuat. Dicatat terbuka di intro dan `source_audit` unit 07.01;
jangan klaim halaman persis sampai dicek.

## Celah dan duplikat yang masih terbuka

- Babak 1 (contoh pola) masih melompati bab perdebatan Adam–Musa
  (hlm. 30–38) dan bab hadis penciptaan Adam (hlm. 39–54).
- Nuh: kumpulan ayat diulang antarunit (wajar untuk metode Ibnu Katsir),
  tetapi penjelasan sesudah banjir, haji, dan kubur Nuh hanya sebagian;
  intro 03.06 menyebut haji/kubur yang tidak ada di matn potongannya.
- Hud: 04.03 melompat dari sekitar hlm. 125 ke akhir bab sebelum Shalih
  (sekitar hlm. 144); delegasi 'Ad, akhir Hud, dan riwayat kubur tidak
  termuat utuh. Shalih: nama pembunuh unta dan Abu Righal hanya di audit
  kutipan/syarah, berlabel riwayat.
- Ibrahim: peristiwa Sarah dan raja Mesir (sumber Hajar) tidak menjadi
  unit tersendiri — intro 05.06 menjanjikannya "unit berikutnya" padahal
  unit berikutnya Hajar di Makkah; sifat/keutamaan dan wafat Ibrahim
  ringkas, angka umur dilompati berlabel.
- Dzurriyah: Ishaq hanya dua potongan berjauhan (awal dan akhir dzikr),
  Ya'qub sangat bergantung kabar Ahlul Kitab berlabel Israiliyat,
  akhir Yusuf/wafat Ya'qub–Yusuf mungkin termasuk selisih halaman di atas.
- Babak 7 baru berisi Ayyub (3 unit). Bab *man uhliku bi-'ammah*
  (sekitar hlm. 375) dan Yunus (sekitar hlm. 396) **belum ada** dalam
  enam tranche ini, sehingga lompatan Ayyub → Musa belum terjembatani.
- Musa baru 08.01–08.05 sampai tongkat dan tangan putih (Thaha 28);
  Harun belum tampil sebagai unit.
- Duplikat ayat antarunit selain Ayyub/Luth umumnya pengulangan
  pengumpulan ayat oleh Ibnu Katsir sendiri (mis. dzabih pada 05.09 dan
  06.02, kabar Ishaq pada 05.08 dan 06.04) dan dipertahankan berlabel.

## Catatan Rino yang diteruskan ke audit ini

- **Dzabih Ismail/Ishaq:** diterapkan — perselisihan salaf disajikan
  hormat tanpa vonis pada 05.09 dan 06.01–06.02 (lihat koreksi 3).
- **Dawud–Uriya, cincin Sulaiman, penyaliban QS an-Nisa 4:157:** tidak
  berada dalam rentang enam tranche ini (Babak 10 dan 12). Catatan itu
  harus dibawa ke audit tranche Dawud–Sulaiman dan Isa: kisah Uriya dan
  cincin Sulaiman dilabeli Israiliyat, penyaliban ditegaskan dengan
  nash QS 4:157. Belum bisa diverifikasi dari paket ini.
- **Klaim total 129 unit:** aritmetikanya cocok bila seluruh tranche
  berikutnya ada — contoh pola 5 + audit ini 60 + tranche
  08.06–12.10 sebanyak 64 = 129. Audit ini hanya membuktikan 60 unit
  rentang ini; total akhir tetap klaim sampai tranche sisanya diaudit,
  apalagi penomoran ulang di sini akan menggeser nomor tranche
  berikutnya yang memakai peta lama.
- **Syamilah batas laju:** diterapkan sebagai catatan jujur per unit;
  cek ulang per unit sebelum terbit, verifikasi tidak diklaim penuh.

## Hasil akhir di folder ini

- `content/khazanah-islam/matn/qashash-al-anbiya-ibnu-katsir/qas-*.json`
  — 60 unit terkoreksi, siap impor selektif oleh induk penggabung.
- `LAPORAN.md` — laporan ini.
- Tidak ada katalog/metadata utuh, tidak ada HTML hasil generator,
  tidak ada push, tidak ada verifikasi live.
# Audit Qashash al-Anbiya — Paket 08.06–12.10 (tujuh tranche)

Audit 2026-12-24 atas tujuh ZIP di `~/workspace/user/files/`:
`08.06-08.15`, `08.16-09.01`, `09.02-10.02`, `10.03-10.12`,
`10.13-11.06`, `11.07-12.06`, `12.07-12.10` (penutup).
Basis pola: `~/workspace/projects/barnabas912-qashash-staging`
(Qashash 01.01–01.05 potongan berlabel; Ibnu Katsir, *mustalla min
al-Bidayah wa an-Nihayah*, tahqiq Musthafa Abd al-Wahid, Mathba'ah Dar
at-Ta'lif Kairo cetakan pertama 1388 H/1968 M, Syamilah book/932
sebagai pembanding, catatan kaki pentahqiq tidak disalin; syarah
≥650 kata, 6 frasa persis dalam matn, 7 faedah, label "Draf AI
disunting Ren, belum ditinjau ahli independen.", Israiliyat/takhrij
jujur).

**Vonis: LULUS BERSYARAT untuk impor selektif.** 64 unit baru
terkoreksi ada di `content/khazanah-islam/matn/qashash-al-anbiya-ibnu-katsir/`
folder ini; aslinya di `original/<rentang>/`; skrip koreksi
`koreksi.py`. Katalog, metadata buku utuh, `entri-metadata-*.json`,
docs, dan BACA-DULU paket asal **tidak diimpor**. Tidak ada push,
tidak ada verifikasi live. Simulasi lokal (salinan staging di /tmp +
64 unit ini): `node tools/build.mjs` dan `node tools/validate.mjs`
**lulus**.

Syarat sebelum terbit:

1. Cek ulang halaman Syamilah 932 **per unit** (bagian Syamilah di
   bawah); jangan klaim verifikasi penuh.
2. Putuskan duplikasi 11.06/11.07 dan penempatan kilas balik 11.01
   (bagian duplikasi); penomoran dipertahankan apa adanya di sini.
3. Metadata buku/fasals staging diperbarui induk penggabung (Babak 9
   menambah Ilyasa', Babak 11 menambah Daniyal, status potongan
   pilihan, Babak 7 belum berisi umat yang dibinasakan dan Yunus),
   tanpa menimpa koreksi contoh pola.
4. Celah isi dinyatakan terbuka; jangan sebut kitab/babak mana pun
   lengkap — matnnya potongan pilihan berelipsis, bukan teks utuh.

## Pemetaan terhadap peta staging dan Audit A

Audit A (`~/workspace/projects/qashash-audit-a/`) menomori ulang peta
lama: Luth 06.01–06.04 → 05.14–05.17, Syu'aib 07.22–07.24 →
05.18–05.20, dzurriyah 07.01–07.18 → 06.01–06.18, Ayyub
07.19–07.21 → 07.01–07.03, Musa tetap 08.01–08.05. Pergeseran itu
**tidak menggeser tranche B**: jumlah babak tetap 12 dan Musa tetap
Babak 8, sehingga 08.06–12.10 paket asal tetap 08.06–12.10, tanpa
penomoran ulang. Rujukan internal tranche B ke peta lama tidak
ditemukan (tidak ada rujukan QAS-05/06/07 lama; penyebutan Yunus
hanya nama surah dan ayat al-An'am 86).

Hitungan gabungan terverifikasi programatik atas contoh pola +
Audit A + Audit B: **129 ID unik, tanpa duplikasi, tanpa celah nomor
di tiap babak** — Babak 1: 5, 2: 2, 3: 6, 4: 6, 5: 20, 6: 18,
7: 3, 8: 24, 9: 9, 10: 16, 11: 10, 12: 10. Jadi klaim total 129
unit benar secara aritmetika penomoran. Itu **bukan** bukti kitab
lengkap: Babak 1 masih melompati bab Adam–Musa dan hadis penciptaan
Adam, Babak 7 baru Ayyub 3 unit (bab *man uhliku bi-'ammah* dan
Yunus belum ada unitnya), dan seluruh matn potongan berelipsis.

Isi tranche B per babak: Babak 8 unit 6–24 (19 unit; total babak
24), Babak 9 unit 1–9 (9), Babak 10 unit 1–16 (16), Babak 11 unit
1–10 (10), Babak 12 unit 1–10 (10).

## Yang terverifikasi baik

- Struktur field sama persis dengan unit contoh pola; tidak ada field
  wajib kosong, placeholder, katalog, metadata utuh, atau unit lama
  ikut terbawa. Ketujuh ZIP hanya berisi unit baru + entri metadata
  + docs + BACA-DULU; ekstraksi aman (tanpa path traversal/symlink,
  `testzip` bersih).
- Syarah hitungan validator staging: **756–906 kata**, semua di atas
  minimum 650. Frasa syarah **6/6 persis** dalam `arabic_vocalized`
  di semua 64 unit; faedah 7, penerapan pelajar muda 4,
  kesalahpahaman 5, pelajaran 5, refleksi 3, rujukan 3 (12.07–12.10:
  4) per unit.
- Harakat nyaris penuh; yang polos hanya label surah, sudah
  diharakati dalam salinan audit (mis. `[الْبَقَرَةِ:`, `[طٰه:`,
  `[صٰ:`, `[آلِ عِمْرَانَ:`). Harakat kata demi kata tetap belum
  ditinjau ahli.
- Label kualitas dan lisensi menunggu keputusan benar di semua unit.
  Sisa frasa "tanpa izin ara" hanya ada di BACA-DULU/docs paket asal
  (tidak diimpor), bukan di unit.
- **Catatan Rino — Dawud–Uriya (10.05, juga 10.06):** diterapkan
  dengan baik. Matn hanya nash QS Shad 38:21–24 + penilaian Ibnu
  Katsir bahwa kisah mufasir di sini kebanyakan dari Israiliyat dan
  tidak ada hadis dari Nabi yang maksum yang wajib diikuti; kisah
  burung emas, perempuan mandi, istri Uriya, zina, dan pembunuhan
  berencana dilabeli Israiliyat yang ditolak, hadis Yazid ar-Raqasyi
  dhaif, pagar qadhf QS an-Nur 24:4 dinyatakan. Rincian itu tidak
  dimuat sebagai fakta.
- **Catatan Rino — cincin Sulaiman (10.13):** diterapkan dengan
  baik. Matn QS Shad 38:34–35 + kata Ibnu Katsir bahwa atsar-atsar
  jasad kebanyakan/seluruhnya diterima dari Israiliyat; cerita
  Jaradah, cincin, setan Shakhr menyamar, ikan, dan empat puluh hari
  dilabeli Israiliyat/atsar tanpa kepastian di syarah dan audit
  kutipan, bukan fakta. Hadis lupa *insya Allah* sahih muttafaq
  'alaih, kaitannya dengan jasad dicatat sebagai penafsiran sebagian
  ulama.
- **Catatan Rino — penyaliban QS an-Nisa 4:157 (12.07):** diterapkan.
  Nash 3:54–55 dan 4:157–159 dikutip, klaim pembunuhan/penyaliban
  atas Isa ditolak tegas menurut nash, perbedaan dengan keyakinan
  Kristiani disampaikan hormat tanpa mengaburkan ayat dan tanpa caci
  maki; *mutawaffika* dicatat diperselisihkan tafsirnya, atsar Ibnu
  Abbas mauquf sanad sahih sampai Ibnu Abbas menurut Ibnu Katsir,
  rincian *syubbiha* tidak setingkat ayat, nama raja berbeda
  antarriwayat.
- **Catatan Rino — dzabih Ismail/Ishaq:** tidak ada di rentang ini
  (Babak 5–6, ditangani Audit A pada 05.09 dan 06.01–06.02 dengan
  hormat kepada perbedaan salaf). Tidak ada vonis dzabih yang
  diselipkan tranche B.
- Penandaan Israiliyat/takhrij pada umumnya jujur: nama Asiyah sahih
  dari hadis, nama mukmin keluarga Fir'aun dan rincian siksaan
  riwayat; angka penyihir/eksodus/korban taubat atsar; nama
  pembunuh sapi, harga sapi, kunci Qarun, nama Yusya'/Kalib, lokasi
  kubur Musa dilabeli; Khidhir nabi/wali diperselisihkan dan hadis
  masih hidup tidak sahih/palsu menurut Ibnu al-Jauzi/Ibnu Katsir;
  kuda api Ilyas dan rincian Ilyasa' Israiliyat; nama Bilqis dan
  Asif riwayat mufasir; Daniyal dan Uzair statusnya diperselisihkan;
  pembunuhan Yahya rincian sejarah/Israiliyat, riwayat pohon-gergaji
  Zakariya gharib/raf' munkar; tempat lahir Isa tidak disebut
  Al-Qur'an; maidah rincian atsar ditimbang; turunnya Isa hadis
  sahih tanpa ramalan tanggal. Pagar kekerasan, takfir, klaim tanah,
  sihir/jin, qadhf, dan vonis atas umat masa kini dinyatakan terbuka.

## Koreksi yang diterapkan (64/64 unit berubah)

1. **Status semua unit** "Dapat dibaca" → "Dapat dibaca (potongan
   pilihan, belum lengkap)", mengikuti contoh pola. Entri metadata
   paket asal yang berstatus polos tidak diimpor.
2. **Awalan "Terjemahan baru:"** dibuang dari `indonesian` semua unit.
3. **Judul babak diseragamkan:** 09.01 menambah Ilyasa' mengikuti
   09.02–09.09; 10.01–10.02 memakai judul Arab lengkap
   قِصَّةُ دَاوُدَ وَسُلَيْمَانَ عَلَيْهِمَا السَّلَامُ; 11.07–11.10 tidak
   lagi memakai judul Zakariya–Yahya sebagai judul babak, semua
   Babak 11 menjadi أَنْبِيَاءُ بَنِي إِسْرَائِيلَ dan judul Indonesia
   menambah Daniyal.
4. **`rights_status` pendek** pada 20 unit diganti versi contoh pola
   (wafat 774 H, tahqiq/catatan/pengantar Musthafa Abd al-Wahid
   tidak disalin).
5. **Label surah polos diharakati** (39 unit berubah teks Arabnya,
   termasuk frasa/audit kutipan yang memuat label itu).
6. **Elipsis yang hilang ditambah:** 08.10, 10.01, 10.02, 10.16
   semula tanpa `[...]` di matn padahal `source_audit`-nya mengklaim
   elipsis terbuka; kini ditandai di awal dan akhir potongan, Arab
   dan terjemahan. Paritas elipsis Arab–terjemahan diluruskan pada
   08.22, 08.24, 12.04.
7. **Audit kutipan 08.06–08.15 kolomnya tertukar**
   (`source_found` berisi penilaian, `grading_or_status` berisi
   catatan lafaz, `wording_note` generik "Dicatat terbuka."): kolom
   diluruskan dan `source_found` diisi jujur bahwa halaman persis
   belum terverifikasi.
8. **Boilerplate intro 08.06–08.15** (harakat/label/lisensi) dibuang;
   label dan lisensi sudah ada di field-nya.
9. **12.07 judul bab dipulihkan utuh.** Paket asal memotong judul bab
   menjadi "pengangkatan Isa ke langit dalam penjagaan Tuhan" tanpa
   elipsis; judul edisi sebenarnya berbunyi *dzikru raf'i Isa ila
   as-sama' fi hifzh ar-rabb, wa bayani kadzib al-yahud wa an-nashara
   fi da'wa ash-shalb*. Bagian kedua dipulihkan di matn dan
   terjemahan (dinyatakan sebagai judul bab Ibnu Katsir) agar elipsis
   tidak menyembunyikan penilaian kritis pengarang; syarahnya tetap
   hormat. Pemotongan ayat 3:55 dan dialog atsar Ibnu Abbas yang
   semula tanpa tanda kini diberi `[...]`.
10. **Catatan tumpang tindih dinyatakan di intro** 11.07 (dengan
    11.06), 11.01 (ayat Thalut dengan 10.01), 10.14 (dengan 10.12).
11. **Setiap unit** diberi catatan audit di
    `source_audit.shamela_role`: halaman Syamilah per unit belum
    seluruhnya dibuka langsung, wajib cek ulang sebelum terbit,
    verifikasi tidak diklaim penuh.

## Verifikasi penutup 12.10

Pola penutup **terverifikasi langsung pada audit ini**, bukan hanya
klaim paket: halaman terakhir juz 2 hlm. 473 dibuka di Syamilah
book/932/888. Isinya akhir nukilan amanah lalu kalimat *wa ila huna
yantahi kitab Qashash al-Anbiya li al-imam Abi al-Fida Ismail bin
Ibnu Katsir, wa al-hamdu lillah 'ala ni'matihi*; sesudah Isa tidak
ada bab lain dalam edisi ini. Koreksi mengikuti halaman itu:
`source_url` 12.10 → `https://shamela.ws/book/932/888`, URL itu
ditambah ke `shamela_urls`, kata لَابِثٍ yang terlewat sesudah
*laysa bi kafir* dipulihkan, dan `source_audit`/audit kutipan
menyatakan halaman 473 dibuka langsung sedangkan halaman perantara
462–472 tetap wajib cek ulang. Catatan pemetaan: hlm. 461 =
932/875 (offset +414) tetapi hlm. 473 = 932/888 (offset +415), jadi
offset +414 **tidak berlaku seragam sampai akhir kitab** — satu
halaman Syamilah tambahan/sisipan ada di rentang 462–473. URL turunan
offset di tranche lain karena itu tidak boleh dianggap pasti.

## Syamilah dan batas laju — dicatat jujur, tidak diklaim penuh

Sebagian halaman paket asal terkena **429 (batas laju)**; banyak URL
diturunkan dari offset cetak juz 2 + 414 atau dari cuplikan
terindeks/cermin edisi sama, bukan dibuka langsung. Keadaan tranche
B sesudah koreksi:

- `shamela_urls` kosong: **tidak ada** (berbeda dengan Audit A yang
  mempunyai 17 unit kosong menurut catatan induk). Tetapi kosong
  bukan satu-satunya ukuran: 8 unit `source_url`-nya hanya akar
  buku `https://shamela.ws/book/932` (08.06, 08.07, 08.09, 08.10,
  08.11, 08.13, 08.14, 08.15 — halaman persisnya memang dinyatakan
  belum terverifikasi paket asal), dan 37 unit hanya mempunyai
  ≤2 URL jangkar bab/akar, bukan rentang halaman potongannya.
- Halaman yang dinyatakan paket asal dibuka langsung antara lain
  932/462 (juz 2 hlm. 48), 932/489 (hlm. 75), awal bab Yusya'
  932/613, Khidhir–Ilyas 932/628, Dawud 932/661, pengangkatan Isa
  932/863 (hlm. 449), sifat Isa 932/875 (hlm. 461). Audit ini hanya
  membuka langsung satu halaman tambahan, penutup 932/888, untuk
  menghindari batas laju berulang; judul bab 449 dan 461 terkonfirmasi
  dari cuplikan terindeks Syamilah.
- Konsekuensinya tegas: lafaz dan nomor halaman cetak **belum
  terverifikasi penuh per unit** dan wajib dicek ulang satu per satu
  ke Syamilah 932 sebelum terbit, terutama 8 unit ber-URL akar,
  unit berjangkar bab saja (09.02–09.09, 10.01–10.02, 11.07–12.06),
  dan rentang 462–472 yang offset-nya bergeser. Jangan mengisi URL
  dari tebakan pola nomor.

## Duplikasi dan celah yang masih terbuka

- **11.06 ↔ 11.07 duplikasi besar** (batas tranche): keduanya
  membuka bab Zakariya–Yahya yang sama, ayat Maryam 1–11/2–7 dan
  Ali Imran 37–38/37–39. Ini pengulangan unit, bukan pengulangan
  ayat pengumpulan Ibnu Katsir. Dipertahankan agar penomoran dan
  total 129 tidak berubah diam-diam, diberi catatan di intro 11.07;
  penggabungan/penomoran ulang perlu keputusan sebelum terbit.
- **11.01 kilas balik Syamwil** berada di luar urutan edisi (dalam
  edisi sebelum Dawud, juz 2 hlm. 255–262) dan ayat Thalutnya
  tumpang tindih 10.01. Dinyatakan terbuka di intro; penempatan
  akhir menunggu keputusan penomoran.
- **10.12 ↔ 10.14** mengulang tema angin/jin pekerja karena edisi
  mengulang pembahasan kerajaan Sulaiman sesudah ayat fitnah;
  dipertahankan mengikuti urutan edisi, dinyatakan di intro 10.14.
- **Urutan editorial Babak 8 tidak sama urutan halaman edisi:**
  sapi (hlm. 136–138) dan Qarun (174–180) mendahului Tih
  (97–108), wafat (193–198) mendahului keutamaan (182–190) dan
  sifat/haji (191–192). Dinyatakan docs paket asal; pembaca perlu
  tahu ini urutan editorial proyek.
- **Babak 7 belum terjembatani:** Ayyub (Audit A) langsung disusul
  Musa; bab umat yang dibinasakan dan Yunus belum ada unitnya.
  12.09 turunnya Isa adalah unit tematik editorial dari sebutan
  ringkas bab raf'/sifat + hadis sahih, dinyatakan apa adanya.
- Rujukan syarah 08.06–08.15 generik (empat rujukan sama untuk 10
  unit, termasuk Bukhari–Muslim pada unit tanpa hadis pokok);
  dinyatakan "dirujuk ringkas tanpa halaman karangan", tetapi
  sebaiknya dipertajam per unit sebelum terbit.
- Harakat kata demi kata, nomor hadis antar cetakan, dan rujukan
  syarah klasik tanpa halaman cetak persis tetap terbuka.

## Hasil akhir di folder ini

- `content/khazanah-islam/matn/qashash-al-anbiya-ibnu-katsir/qas-*.json`
  — 64 unit terkoreksi (08.06–12.10), siap impor selektif.
- `original/<rentang>/` — isi tujuh ZIP apa adanya.
- `koreksi.py` — skrip koreksi yang diterapkan.
- `LAPORAN.md` — laporan ini.
- Tidak ada katalog/metadata utuh, tidak ada HTML hasil generator di
  folder ini, tidak ada push, tidak ada verifikasi live.
# Laporan — Injil Barnabas Bab 13–16 (persiapan, belum unggah)

Disiapkan 24 Desember 2026. **Tidak di-push, tidak live.** Basis format/panel/
sejarah jujur: Bab 9–12 di `barnabas912-qashash-staging/content/klasik-dunia/
chapters/` (Bab 12 templat skema; urutan kunci JSON identik, terverifikasi
programatis). Satu paragraf baca utuh per bab (BAR-13.01 s.d. BAR-16.01),
field `english` berisi teks Italia ejaan lama (label tampil Teks Italia),
panel intro/glosarium 3/catatan penerjemah 3/renungan 3/kolofon, label
"Draf AI disunting Ren", lisensi "Menunggu keputusan proyek", penulisan jujur
lengkap tiap bab (naskah Italia akhir abad ke-16 Wina Cod. 2662, 222 bab,
bukan bukti Barnabas abad ke-1, Dekret Gelasian belum terbukti kitab sama,
Arab 1908 dari Inggris Ragg, Spanyol hilang/salinan parsial abad ke-18 Sydney).

## Sumber persis
1. Italia+Inggris paralel Ragg 1907, hlm. cetak 22–30 (Bab 13–16; Bab 17 mulai
   hlm. 30 sebagai batas akhir, tidak ikut): https://archive.org/stream/gospelbarnabas00ragggoog/gospelbarnabas00ragggoog_djvu.txt
2. Salinan OCR kedua edisi sama (terbersih, pemeriksaan silang):
   https://archive.org/stream/the-gospel-of-barnabas-italian-text-and-english-translation/The%20Gospel%20of%20Barnabas%20-%20Italian%20Text%20%20and%20English%20Translation_djvu.txt
3. Salinan OCR ketiga: https://dn760105.eu.archive.org/0/items/thegospelofbarn00unknuoft/thegospelofbarn00unknuoft_djvu.txt
Terjemahan Indonesia langsung dari Italia; Inggris Ragg hanya pembanding,
tidak disalin (Laura Ragg wafat 1962, hak Indonesia mungkin s.d. akhir 2032).

## Isi & hitungan (kata Italia tanpa tanda •)
| Bab | Judul Indonesia | Kata Italia | Kata Indonesia |
|-----|-----------------|-------------|----------------|
| 13 | Ketakutan Yesus yang Ajaib, Doanya, dan Penghiburan Ajaib Malaikat Jibril | 269 | 251 |
| 14 | Sesudah Puasa Empat Puluh Hari Yesus Memilih Dua Belas Rasul | 249 | 230 |
| 15 | Mukjizat Yesus pada Pesta Pernikahan Mengubah Air Menjadi Anggur | 237 | 218 |
| 16 | Ajaran Ajaib Yesus kepada Para Rasul tentang Perubahan dari Hidup yang Jahat | 565 | 527 |

Judul Italia apa adanya: XIII. Timor di iessu notabile he sua oratione he il
mirabil conforto dello angello gabrielo / XIV. Dapoi il digiuno di quaranta
giorni iessu ellege duodeci apostoli / XV. Miracholo fato da iessu nelle nozze
conuertendo la aqua in uino / XVI. Mirabile ammaestramento che fece iessu alli
apostoli circha alla mutatione della mala uita. Nomor menyambung Bab 12 dan
berhenti sebelum Bab 17 (Filipus meminta mengenal Allah) — tanpa geser nomor.

## OCR ragu / keputusan teks (cek halaman cetak bila audit ketat)
- OCR membaca DIO sebagai pio/DIG/DID; direkonstruksi DIO huruf besar pola
  Bab 9–12, kecuali "menssa di Dio" dan "potente Dio" Bab 16 (salinan
  terbersih: Dio). "DIO nostro signore" Bab 16 dari OCR "pro nostro signore".
- Huruf glos Arab judul (XIIIe, XIVd, XVIc), penanda folio 12b–15b, catatan
  kaki/tepi Arab tidak masuk paragraf baca; titik edisi jadi •, koma dipertahankan.
- Bab 13: per[che] kurung siku edisi dipertahankan; "parole parole (sic)" MS
  ditulis sekali; chastrado vs montone dibedakan (biri-biri vs domba jantan).
- Bab 14: "alli quali sempre cho li sachreti diuini" tampaknya kehilangan kata
  kerja (catatan edisi mengusulkan scopri); Italia apa adanya, Indonesia
  "selalu membuka rahasia-rahasia ilahi", dinyatakan di catatan penerjemah.
  "he he (sic)" MS pada "uenero li angioli he minisstrorno" ditulis sekali.
- Bab 15: "mandato ci" (OCR salinan ketiga "mandate ci") dipilih mandato;
  signore mulut pelayan = tuan.
- Bab 16: "Elgie imposibile peroche uoi trouate" tanpa negasi dalam Italia
  (makna Inggris Ragg: tidak dapat menemukan ketenangan); Indonesia mengikuti
  makna konteks "Mustahil kamu menemukan ketenangan" — titik ragu utama,
  layak dicek Ren ke cetakan. regpno, hochij, monddo, Vno ejaan apa adanya.
- Pagar bacaan ditandai jujur: Ismail bukan Ishak (Bab 13), daftar rasul tanpa
  Tomas/Simon Zelot + Barnabas/Tadeus dan Yudas disalib (Bab 14), Pondok Daun
  dan pengakuan nabi sejati (Bab 15), rangkaian Matius/Lukas + 640.000 (Bab 16).

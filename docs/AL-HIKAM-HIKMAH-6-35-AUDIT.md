# Audit Al-Hikam Hikmah 6–35 (tiga paket selektif)

Hasil audit Ren atas `Pustaka-Klasik-Terbuka-Al-Hikam-Hikmah-6-15.zip`, `-16-25.zip`, dan
`-26-35.zip`, dibandingkan basis contoh Hikmah 1–5 di staging bersama
(`content/khazanah-islam/matn/al-hikam-ibn-athaillah/hik-01..05.json`, metadata buku
`al-hikam-ibn-athaillah`, katalog `data/books.json`). Bahan ekstraksi di
`workspace/projects/alhikam635-bahan/` (termasuk teks OpenITI yang diunduh dan dibuka
langsung untuk audit ini). Folder ini hanya berisi 30 JSON unit baru terkoreksi
`hik-06.json` … `hik-35.json` + dokumen audit ini. Tanpa katalog, tanpa metadata buku
utuh, tanpa unit lama. Staging bersama tidak diubah.

## Keputusan audit Rino (diterapkan dan diverifikasi)

- **Hikmah 16 mengikuti OpenITI.** Matn unit terkoreksi memuat tujuh pertanyaan
  *kayfa yutaṣawwar* + penutup *yā ‘ajaban* persis acuan OpenITI Dar al-Iman 1406 H,
  termasuk pertanyaan keempat tanpa kata شيء sesudah يحجبه
  («كيف يتصور أن يحجبه وهو أظهر من كل شيء») yang dalam paket asal ditambah شيء dan
  kini diselaraskan ke OpenITI. Dua klausa tambahan pada Iqazh al-Himam Ibnu Ajibah
  dan asy-Syarnubi — وهو الذي ظهر بكل شيء dan وهو الذي ظهر في كل شيء — **dicatat
  terbuka** pada `source_audit.text_basis` unit Hikmah 16 dan **tidak digabungkan
  diam-diam** ke dalam matn, sesuai keputusan Rino.
- **Kawasan transkripsi OpenITI yang rusak dilengkapi dari pembanding dan dinyatakan
  per unit** pada `source_audit.text_basis` masing-masing (lihat daftar koreksi di
  bawah): Hikmah 6, 10, 13, 14, 15, 19, 20, 21, 24, 29, 32, 33, 34. Tidak ada
  perbaikan diam-diam; setiap pelengkapan menyebut bacaan OpenITI apa adanya dan
  pembanding yang dipakai (Iqazh al-Himam / asy-Syarnubi).

## Temuan terbesar: paket 26–35 bergeser +2

Paket 6–15 dan 16–25 lolos pada pokoknya (penomoran lazim 264 hikmah benar, termasuk
Hikmah 16 sebagai satu hikmah panjang). Paket 26–35 **mengulang Hikmah 24–25 sebagai
26–27**, sehingga seluruh sisanya bergeser +2 dan Hikmah 33–35 yang sebenarnya tidak
ada dalam paket. Pemetaan koreksi:

| File paket asal | Isi sebenarnya | Unit terkoreksi |
|---|---|---|
| hik-26, hik-27 | duplikat Hikmah 24, 25 | dibuang (sudah ada dari paket 16–25) |
| hik-28 | Hikmah 26 (من علامات النجاح…) | hik-26 |
| hik-29 | Hikmah 27 (من أشرقت بدايته…) | hik-27 |
| hik-30 | Hikmah 28 (ما استودع في غيب السرائر…) | hik-28 |
| hik-31 | Hikmah 29 (شتان بين من يستدل به…) | hik-29 |
| hik-32 | Hikmah 30 (لينفق ذو سعة…) | hik-30 |
| hik-33 + hik-34 | Hikmah 31 (اهتدى الراحلون… قل الله ثم ذرهم…) | hik-31 (digabung) |
| hik-35 | Hikmah 32 (تشوفك إلى ما بطن فيك…) | hik-32 |
| — (tidak ada) | Hikmah 33 (الحق ليس بمحجوب عنك…) | hik-33 (baru) |
| — (tidak ada) | Hikmah 34 (اخرج من أوصاف بشريتك…) | hik-34 (baru) |
| — (tidak ada) | Hikmah 35 (أصل كل معصية…) | hik-35 (baru) |

Penggabungan Hikmah 31: «قل الله ثم ذرهم في خوضهم يلعبون» (QS al-An‘am 6:91) adalah
penutup Hikmah 31 dalam penomoran lazim, bukan hikmah tersendiri; matn, terjemahan,
transliterasi, syarah (8 frasa), faedah, penerapan pemuda, koreksi salah paham, dan
takhrij kedua unit asal digabungkan dan dinomori ulang menyeluruh
(id/slug/page_slug/fasal_number/unit_number/title/meta_description/done_key).

Unit baru Hikmah 33–35 ditulis dalam audit ini mengikuti pola basis persis: intro,
Arab berharakat editorial, transliterasi berglos, terjemahan, syarah (makna global +
6 frasa persis matn + 7 faedah + 4 penerapan pemuda + 5 koreksi salah paham +
rujukan), 5 pelajaran pemuda, 3 pertanyaan refleksi, takhrij jujur, audit sumber,
label dan lisensi persis.

## Koreksi lain (terverifikasi terhadap teks OpenITI yang diunduh)

1. **Penanda halaman**: paket mengklaim Hikmah 22–25 «sebelum penanda PageV01P282»;
   sebenarnya penanda itu terletak tepat sebelum Hikmah 22. `text_basis` Hikmah 22–35
   dikoreksi menjadi «sesudah penanda PageV01P282».
2. **Hikmah 6**: OpenITI menutup «لا في الوقت الذي تريده» (dhamir -hu); unit membaca
   تُرِيدُ tanpa dhamir — kini dicatat. («أمدالا عطاء» tanpa spasi sudah dicatat paket.)
3. **Hikmah 19**: paket mengklaim OpenITI membaca لاستعملك; sebenarnya OpenITI menulis
   «فلو أرادك لاستعمال من غير إخراج» (salah salin). Catatan varian diluruskan: matn
   memakai bacaan Iqazh al-Himam, perbaikan dinyatakan terbuka.
4. **Hikmah 20**: OpenITI menulis «ما أراد همة سالك» (tanpa ta) dan «ونادته حقائقها»;
   paket mengklaim susunan sama. Catatan diluruskan: matn membaca مَا أَرَادَتْ dan
   وَنَادَتْهُ dari pembanding, dinyatakan terbuka.
5. **Hikmah 21**: OpenITI menulis «وطلبك لغيره حياتك منه» (tanpa لقلة sama sekali),
   bukan «لقلة حياتك» seperti klaim paket. Catatan diluruskan.
6. **Hikmah 24**: OpenITI menulis «في هذا الدار»; matn membaca هَذِهِ الدَّارِ dari
   pembanding — kini dicatat (paket semula menyatakan tidak ada varian).
7. **Hikmah 26** (asal 28): varian النَّجْحِ vs النَّجَاحِ ditambahkan; OpenITI
   membaca النجاح dan diikuti.
8. **Hikmah 29** (asal 31): OpenITI membaca «يستدل عليه به عرف الحق لأهله» tanpa
   المستدل; catatan varian paket keliru dan diluruskan — matn memakai bacaan lazim
   الْمُسْتَدِلُّ بِهِ dari pembanding, dinyatakan terbuka. Harakat تُوْصِلُ
   dibetulkan menjadi تُوصِلُ.
9. **Transliterasi paket 26–35** dinormalkan ke gaya paket 6–25 (maṭlab/ṭālib,
   baṭana, khawḍ, waṣfihā, aṣlihi, wuṣūl, ḥattā, ẓahara, wāṣilūn, dsb.).
10. **Kejujuran rujukan**: `references` semua unit kini menyatakan rujukan Ibnu Abbad
    ar-Rundi adalah tradisi syarah klasik dan halaman per hikmah pada edisi cetaknya
    tidak dibuka langsung dalam audit ini (docs paket sendiri mengakuinya).
11. Varian yang sudah benar dari paket dipertahankan: Hikmah 8 (أن قل/إن قل,
    مبديها/مهديها), 9 (لتنوع/بتنوع), 10 («وجودسر»), 13 («جناته غفلاته» → جنابة),
    14 («رأي الكون» → رأى), 15 (penanda ms01 bukan matn), 17 (يحدث/يظهر),
    18 (النفس/النفوس), 23 (فروغ/فراغ), 30 (tanda kurung ayat), 32 (عن الغيوب →
    من الغيوب), 33 (عنك dan لوجوده dari pembanding), 34 (اخرج), 35 (أصل/أصول).

## Takhrij dan pagar (diperiksa, dipertahankan)

- Kutipan ayat yang nyata dinyatakan sebagai kutipan: Hikmah 20 (QS al-Baqarah 2:102),
  30 (QS ath-Thalaq 65:7 dengan isyarat batin penulis dibedakan dari tafsir resmi),
  31 penutup (QS al-An‘am 6:91), 33 penutup (QS al-An‘am 6:18/61).
- Selebihnya gema makna atau ketiadaan kutipan dinyatakan eksplisit pada
  `quotation_audit`; tidak ada hadis yang diklaim tanpa sumber, tidak ada derajat
  hadis karangan. Hikmah 21 mencatat kutipan syarah Iqazh bukan bagian matn.
- Pagar ada pada `misconceptions` tiap unit: tasawuf bukan fatwa; fana/kasyf/
  karamah/wahdatul wujud dan perbedaan ulama dicatat hormat tanpa vonis takfir;
  tawakal/tajrid/tadbir/uzlah/zuhud bukan meninggalkan usaha, perencanaan,
  pengobatan, keluarga, atau kerja; takdir bukan fatalisme; rezeki dan gaib tidak
  diklaim mutlak; kesedihan berlarut diarahkan ke orang terpercaya/profesional
  (Hikmah 12, 33, 35). Label tiap unit persis «Draf AI disunting Ren, belum ditinjau
  ahli independen.» dan lisensi persis «Lisensi terjemahan dan syarah menunggu
  keputusan proyek.»; `shamela_urls` kosong jujur.

## Validasi program

- 30 unit, kunci JSON persis sama dengan basis hik-01; id/slug/done_key konsisten
  nomor; frasa syarah persis substring matn berharakat (tanpa pengecualian).
- Kata syarah (makna global + judul & penjelasan frasa + faedah + penerapan pemuda +
  koreksi salah paham): **rentang 751–932 kata**, semua ≥650. Terendah Hikmah 12
  (751), tertinggi Hikmah 31 gabungan (932, 8 frasa); unit baru 33/34/35 =
  883/814/823 kata. Unit lain 6 frasa, 7 faedah, 4 penerapan, 5 salah paham.

## Struktur fasals metadata yang perlu ditambah (tidak diubah di sini)

Pada metadata buku `al-hikam-ibn-athaillah`, tambahkan 30 entri ke `fasals`
sesudah HIK-05, masing-masing berbentuk persis entri basis:
`{"id": "HIK-NN", "number": N, "status": "Dapat dibaca", "title_arabic": <arabic_vocalized unit>, "title_id": <title_id unit> + " (judul editorial proyek; kitab tidak memberi judul per hikmah)"}`.
Entri paket asal 26–35 **tidak boleh dipakai** (bergeser +2 dan duplikat); ambil
`title_arabic`/`title_id` dari unit terkoreksi folder ini. Daftarnya:

| id | number | title_id (tanpa keterangan editorial) |
|---|---:|---|
| HIK-06 | 6 | Terlambatnya pemberian bukan alasan berputus asa dari doa |
| HIK-07 | 7 | Jangan ragukan janji Allah karena belum terwujud |
| HIK-08 | 8 | Pintu pengenalan yang dibuka Allah lebih besar dari amalmu |
| HIK-09 | 9 | Ragam amal lahir dari ragam keadaan batin |
| HIK-10 | 10 | Amal adalah jasad, ikhlas adalah ruhnya |
| HIK-11 | 11 | Tanam dirimu di tanah ketersembunyian |
| HIK-12 | 12 | Uzlah yang membuka medan perenungan |
| HIK-13 | 13 | Empat penghalang cahaya hati |
| HIK-14 | 14 | Alam semesta gelap, diterangi penampakan al-Haqq |
| HIK-15 | 15 | Terhijab oleh yang tidak wujud bersama-Nya |
| HIK-16 | 16 | Bagaimana sesuatu dapat menghijab Dia yang menampakkan segalanya |
| HIK-17 | 17 | Menghendaki selain yang Allah tampakkan adalah kebodohan |
| HIK-18 | 18 | Menunda amal menunggu waktu luang adalah kelalaian jiwa |
| HIK-19 | 19 | Jangan minta dipindah keadaan untuk dipakai Allah |
| HIK-20 | 20 | Yang engkau cari ada di depanmu; jangan berhenti dan jangan tertipu |
| HIK-21 | 21 | Empat bentuk permintaan yang perlu diperiksa |
| HIK-22 | 22 | Setiap napas berjalan dengan takdirnya |
| HIK-23 | 23 | Jangan menunggu hilangnya pengganggu untuk bermuraqabah |
| HIK-24 | 24 | Jangan heran pada keruh dunia |
| HIK-25 | 25 | Yang dicari dengan Tuhanmu tidak terhenti |
| HIK-26 | 26 | Sukses di akhir ditandai kembali kepada Allah di awal |
| HIK-27 | 27 | Awal yang bercahaya, akhir yang bercahaya |
| HIK-28 | 28 | Yang tersimpan di batin akan tampak di lahir |
| HIK-29 | 29 | Berbeda jauh: berdalil dengan Allah dan berdalil untuk sampai kepada-Nya |
| HIK-30 | 30 | Yang lapang dan yang sempit rezekinya di jalan Allah |
| HIK-31 | 31 | Cahaya arah bagi pejalan, cahaya pertemuan bagi yang sampai; katakan: Allah |
| HIK-32 | 32 | Periksa aib dirimu, bukan mengintip gaib |
| HIK-33 | 33 | Bukan al-Haqq yang terhijab, melainkan engkau |
| HIK-34 | 34 | Keluar dari sifat yang menentang kehambaan |
| HIK-35 | 35 | Akar maksiat: ridha terhadap diri sendiri |

Selain fasals, saat penggabungan nanti metadata buku perlu diperbarui seperlunya oleh
penggabung (bukan di folder ini): `status` dan `description` yang kini masih
«Contoh pola: Hikmah 1–5» menjadi Hikmah 1–35 dapat dibaca, dan entri katalog
`data/books.json` slug `al-hikam-ibn-athaillah` statusnya diselaraskan. Generator/
validator dan unggahan di luar lingkup audit ini.

## Keterbatasan

- Halaman cetak persis edisi Dar al-Iman untuk Hikmah 6–35 belum terverifikasi
  (hanya penanda PageV01P282 pada transkripsi); pembanding cetak independen visual
  kata demi kata belum dilakukan.
- Harakat lengkap bersifat editorial, belum ditinjau ahli independen; beberapa
  bacaan mengikuti pembanding pada kawasan transkripsi rusak sebagaimana dinyatakan
  per unit, bukan tahqiq kritis.
- Rujukan Ibnu Abbad ar-Rundi per hikmah dari tradisi syarah klasik, halaman edisi
  cetaknya tidak dibuka langsung; halaman Iqazh al-Himam yang dirujuk paket
  (Hikmah 6–25) tidak dibuka ulang satu per satu dalam audit ini, dan untuk
  Hikmah 26–35 halaman Iqazh tidak diklaim.
- Syarah dan terjemahan tulisan baru proyek (unit 33–35 tulisan audit ini), label
  draf AI disunting Ren tetap berlaku; lisensi menunggu keputusan proyek.

# Ta‘lim al-Muta‘allim — Fasal 8–10

Paket kumulatif kitab *Ta‘lim al-Muta‘allim Thariq at-Ta‘allum* karya
Burhanuddin az-Zarnuji (tahun wafat diperselisihkan). Status setelah paket ini:
**Muqaddimah dan Fasal 1–10 dapat dibaca**. Fasal 11–13 dalam penyiapan, dikerjakan 2–3 fasal per paket berikutnya.

Pemecahan fasal menjadi unit bacaan adalah keputusan editorial proyek;
az-Zarnuji membagi kitabnya menjadi muqaddimah dan 13 fasal. Setiap unit
memuat teks Arab lengkap berharakat (Scheherazade New lokal), transliterasi
frasa penting, terjemahan Indonesia lengkap tulisan baru, panel Syarah (makna
global, syarah per frasa dengan frasa Arab persis dari matn, faedah, penerapan
untuk pelajar muda, kesalahpahaman yang diluruskan, rujukan), pelajaran untuk
pelajar muda, tiga pertanyaan refleksi, dan audit kutipan. Label kualitas:
draf AI yang disunting Muse, belum ditinjau ahli independen. Lisensi
terjemahan dan syarah menunggu keputusan proyek.

## Unit baru pada paket ini

| ID | Judul editorial | Syarah |
| --- | --- | --- |
| TAL-08.01 | Dari Buaian sampai Liang Lahat | 712 kata |
| TAL-08.02 | Waktu Terbaik dan Mengganti Suasana Belajar | 748 kata |
| TAL-09.01 | Sayang, Menasihati, dan Tidak Hasad | 762 kata |
| TAL-09.02 | Jangan Bertengkar, Sibukkan Dirimu dengan Kebaikan | 829 kata |
| TAL-09.03 | Berbaik Sangka dan Memilih Damai | 797 kata |
| TAL-10.01 | Selalu Siap Mencatat Faedah | 788 kata |
| TAL-10.02 | Sedikit Setiap Hari dan Menangkap Kesempatan Guru | 893 kata |
| TAL-10.03 | Menanggung Kesulitan dan Merendahkan Diri untuk Ilmu | 792 kata |

## Catatan sumber, perbedaan redaksi, dan takhrij kelompok ini

# Catatan Fasal 8–10 Ta‘lim al-Muta‘allim

Unit ditulis ke `repo/content/khazanah-islam/matn/talim-al-mutaallim/`.
Katalog/metadata/generator/validator/README tidak diubah, build tidak dijalankan,
tidak ada unggahan. Field bersama disalin dari `tal-01-01.json`.

## Daftar unit dan kata syarah

Hitungan kata syarah = global_meaning + phrase_sections[].explanation + benefits +
youth_application + misconceptions (menurut standar tugas).

| ID | Judul editorial | Kata syarah |
| --- | --- | --- |
| TAL-08.01 | Dari Buaian sampai Liang Lahat | 712 |
| TAL-08.02 | Waktu Terbaik dan Mengganti Suasana Belajar | 748 |
| TAL-09.01 | Sayang, Menasihati, dan Tidak Hasad | 762 |
| TAL-09.02 | Jangan Bertengkar, Sibukkan Dirimu dengan Kebaikan | 829 |
| TAL-09.03 | Berbaik Sangka dan Memilih Damai | 797 |
| TAL-10.01 | Selalu Siap Mencatat Faedah | 788 |
| TAL-10.02 | Sedikit Setiap Hari dan Menangkap Kesempatan Guru | 893 |
| TAL-10.03 | Menanggung Kesulitan dan Merendahkan Diri untuk Ilmu | 792 |

Pemecahan: Fasal 8 = 2 unit, Fasal 9 = 3 unit, Fasal 10 = 3 unit, mengikuti
gagasan utuh dan panjang teks nyata.

Verifikasi python sendiri lulus untuk semua unit: JSON valid, urutan field sama
dengan contoh, frasa syarah persis ada di `arabic_vocalized`, kata syarah ≥650,
reflection_questions = 3, lessons_for_youth 3–5, benefits 5–8,
phrase_sections 3–6, references ≥2.

## Sumber yang benar-benar dibuka

- Pola: `repo/docs/TALIM-MUQADDIMAH-FASAL-01.md`, `tal-01-01.json`, `tal-01-03.json`.
- Acuan utama tahqiq Marwan Qabbani via transkripsi Arsyif al-Islam:
  - https://islamarchive.cc/ketab_content/93084 (halaman 1, pengantar muhaqqiq)
  - https://islamarchive.cc/ketab_content/93084/p-50 (akhir Fasal 7, awal Fasal 8)
  - https://islamarchive.cc/ketab_content/93084/p-51 (akhir Fasal 8, awal Fasal 9)
  - https://islamarchive.cc/ketab_content/93084/p-52 (Fasal 9)
  - https://islamarchive.cc/ketab_content/93084/p-53 (Fasal 9)
  - https://islamarchive.cc/ketab_content/93084/p-54 (akhir Fasal 9, awal Fasal 10)
  - https://islamarchive.cc/ketab_content/93084/p-55 (Fasal 10)
  - https://islamarchive.cc/ketab_content/93084/p-56 (akhir Fasal 10, awal Fasal 11)
  Catatan kaki/takhrij muhaqqiq tidak disalin ke unit; hanya varian redaksi dan
  status yang dicatat pada audit/catatan ini.
- Pembanding cetakan ad-Dar as-Sudaniyah: OCR lokal
  `sumber/sudaniyah.txt` baris sekitar 4145–4340 (Fasal 8–10). OCR buruk dan
  urutan halaman kacau, hanya pembanding.
- Pemeriksaan redaksi tambahan (bukan acuan, terjemahannya tidak dipakai):
  https://www.matnduo.com/books/talim-mutaallim/8 dan
  https://www.matnduo.com/books/talim-mutaallim/9 (memuat Fasal 9 dan 10).
- Edisi Dar Ibn Katsir tidak dibuka dan tidak diklaim.
- Syamilah: tidak ada edisi teks mandiri Ta‘lim; URL bibliografis contoh
  dipertahankan pada source_audit (shamela.ws/book/2118/506, /819/662, /1242/975).
  Halaman Syamilah lain yang muncul pada hasil pencarian takhrij dicantumkan di bawah.

## Judul fasal dan perbedaan redaksi

- Fasal 8: فصل في وقت التحصيل — sama pada Qabbani dan Sudaniyah.
- Fasal 9: فصل في الشفقة والنصيحة — sama pada keduanya.
- Fasal 10: فصل في الاستفادة واقتباس الأدب — sama pada Qabbani dan Sudaniyah;
  sebagian edisi/daftar isi memendekkan menjadi في الاستفادة saja (terlihat pada
  syarah Ibrahim bin Isma‘il dan sebagian daftar isi). Judul panjang dipakai,
  varian dicatat pada source_audit unit Fasal 10.
- Nama Hilal: bacaan utama هِلَالُ بْنُ يَسَارٍ mengikuti dua manuskrip dan cetakan
  yang dipakai Qabbani; editor menambahkan [بن زيد] dalam kurung. Cetakan
  Sudaniyah (OCR) dan sebagian edisi: هلال بن زياد بن يسار. Dicatat, tidak digabung.
- Kalimat Muhammad bin al-Hasan tentang air/kantuk ditandai muhaqqiq sebagai
  tambahan dalam dua manuskrip; tetap dimuat karena ada pada Sudaniyah, dicatat
  pada audit TAL-08.02.
- Ucapan ‘Isa: manuskrip تتخلصوا berbanding bacaan utama تربحوا (dari cetakan,
  menurut catatan Qabbani); dicatat pada audit TAL-09.02.
- لا سيما: kata لا ditambahkan editor Qabbani; aslinya سيما. Bacaan utama memakai
  لَا سِيَّمَا.
- Bait Yusuf al-Hamadzani: manuskrip kedua دع المراء لا تجزه… berbanding
  لا تجز إنسانا…; kata إنسانا dalam kurung editor.
- Syair إذا شئت: فرم للعلى… وازدد من العلم (matn) berbanding فسام العلى… وازدد من
  الفضل… من ازداد فضلا (al-Bidāyah); urutan غما/هما bertukar.
- Syair بلوت الناس: ختال/خلاب, طرا/جمعا, urutan bait 2–3, أشد وقعا وأصعب/أشد هولا
  وأفظع antar-riwayat.
- Syair تنح عن القبيح: فلا تكده (matn) berbanding ولم تكده (riwayat al-Watsiq);
  حسنا/حسنى.
- Syair al-Busti: ظلما (matn) berbanding عسفا (riwayat lain).
- Ucapan Yahya bin Mu‘adz: النهار مضيء فلا تكدره (matn) berbanding النهار نقي فلا
  تدنسه (Shifat ash-Shafwah) dan الإسلام نقي… (Latha’if al-Ma‘arif).
- Bait لهفا: riwayat al-Laknawi لهفى على فوت الليالي لهفى… menurut catatan Qabbani.

## Ringkasan takhrij penting/diperselisihkan

URL yang benar-benar muncul/dibuka pada pencarian takhrij (hasil pencarian dibaca;
halaman yang dibuka penuh hanya yang disebut pada bagian sumber di atas kecuali
disebut lain):

- وقت التعلم من المهد إلى اللحد: matn berawalan qila, bukan hadis. Bentuk perintah
  اطلبوا العلم من المهد إلى اللحد dinilai bukan hadis/maudhu‘; Abu Ghuddah,
  Qīmat az-Zamān (shamela.ws/book/96882/26); Islamweb fatwa 60804
  (islamweb.net/amp/ar/fatwa/60804); Ibn Baz (shamela.ws/book/7680/287).
- Kisah Hasan bin Ziyad 80-40-40: belum terverifikasi, bermasalah kronologis
  (w. 204 H, umur ±88; qadhi Kufah 194 H). Qabbani sendiri mencatat tidak
  memverifikasi tahun lahirnya sehingga kebenaran kisah tidak diketahui.
  Biografi: al-Jawāhir al-Mudhiyyah; shamela.ws/book/9579/69 (Abjad al-‘Ulūm).
- ظنوا بالمؤمنين خيرا: lafaz persis belum ditemukan dalam kitab hadis yang
  ditelusuri; Qabbani hlm. 53 transkripsi: لم أجد هذا النص بلفظه; Hadith Answers
  (hadithanswers.com/think-good-of-the-believers). Makna ditegaskan QS al-Hujurat
  49:12, QS an-Nur 24:12, al-Bukhari 5143, Muslim 2563.
- Kisah Hilal/mihbarah: tidak ditemukan sanad; Qabbani hlm. 55: لم أجد هذا الحديث
  بنصه ولا بمعناه…; Dīwān al-Aḥādīts no. 2441 (diwan-ahadiths.com/hadith/2441).
  Tidak ditegaskan maudhu‘, tetapi tidak terbukti dan bukan hujah. Hilal bin Zaid
  bin Yasar Abu ‘Iqal dinilai munkar al-hadits, tetapi kesamaan tokohnya tidak terbukti.
- احتملوا من السفيه واحدة: dinisbatkan kepada ‘Isa bin Maryam tanpa sanad; sumber
  independen lebih awal belum ditemukan; penukil kemudian mengutip az-Zarnuji
  (shamela.ws/book/7436/252). Qabbani mencatat tidak ada dalam Injil yang beredar.
- إذا كنت في أمر فكن فيه: atribusi kepada ‘Ali belum terverifikasi; semakna bait
  syair …فكن فيه محسنا dalam literatur adab/nahwu (shamela.ws/book/408/215).
- Syair teridentifikasi: بلوت الناس = al-Afwah al-Audi (shamela.ws/book/30183/212;
  shamela.ws/book/23802/166); إذا ساء فعل المرء = al-Mutanabbi, diwannya
  (shamela.ws/book/11790/5248); إذا شئت أن تلقى عدوك dinisbatkan al-Bidāyah kepada
  Abu al-Fath al-Busti, atribusi kemudian kepada Ibn ath-Thayyib asy-Syarqi mustahil
  kronologis; تنح عن القبيح dinisbatkan kepada khalifah al-Watsiq (al-Bidāyah,
  peristiwa 232 H); ذو العقل لا يسلم = Abu al-Fath al-Busti menurut matn;
  لهفا على فوت التلاقي = gubahan az-Zarnuji sendiri menurut pengakuannya;
  لا تجز إنسانا = Yusuf al-Hamadzani menurut penukilan matn, belum terverifikasi
  independen; أرى لك نفسا penyairnya tidak diketahui pasti.
- Ucapan Yahya bin Mu‘adz terverifikasi dalam Shifat ash-Shafwah
  (shamela.ws/book/12031/1311) dengan varian lafaz.
- Kisah ‘Isham pena satu dinar dan wasiat Husamuddin: hikayat adab tanpa sanad,
  penukil kemudian menukil az-Zarnuji (shamela.ws/book/96882/27).
- Ucapan anonim (المحسن سيجزى, من أراد أن يرغم, عليك أن تشتغل, من حفظ فر,
  العلم ما يؤخذ من أفواه الرجال, العلم عز لا ذل فيه, ابن المعلم): sumber klasik
  independen belum ditemukan; العلم ما يؤخذ semakna ucapan al-Auza‘i dalam
  Jāmi‘ Bayān al-‘Ilm Ibn ‘Abdil Barr.

Kehati-hatian yang diterapkan: konteks usia/zaman disampaikan tanpa mematahkan
semangat pelajar dewasa; nasihat dan kerendahan hati ditegaskan bukan pembenaran
kekerasan/perundungan (melapor kepada guru/orang dewasa dianjurkan); mengambil
faedah dari siapa pun disertai verifikasi; tidak ada fatwa pribadi.

## Belum terverifikasi / perlu ditinjau ahli

- Edisi Dar Ibn Katsir belum dibuka; identifikasi transkripsi Arsyif sebagai
  edisi Qabbani belum diverifikasi visual terhadap PDF cetakan.
- Harakat kata demi kata adalah hasil penyuntingan proyek dan perlu pemeriksaan
  ahli sebelum dianggap final, terutama nama-nama tokoh (Khwahar Zadah, al-‘Amid)
  dan bait-bait syair.
- Sanad/atribusi kisah dan ucapan yang ditandai belum terverifikasi pada audit
  masing-masing unit.
- Seluruh terjemahan dan syarah draf AI yang disunting Muse, belum ditinjau
  ahli independen; lisensi menunggu keputusan proyek.

## Edisi acuan (sama seperti paket Muqaddimah–Fasal 1)

Acuan utama tahqiq Marwan Qabbani (al-Maktab al-Islami, Beirut, cetakan
pertama 1401 H/1981 M; teks diperiksa melalui transkripsi Arsyif al-Islam),
pembanding cetakan ad-Dar as-Sudaniyah lil-Kutub, Khartoum (archive.org).
Edisi Dar Ibn Katsir (al-Khaimi dan Hamdan) belum dibuka teksnya dan tidak
diklaim. Di Maktabah Syamilah tidak ada edisi teks mandiri *Ta‘lim*; yang
dibuka hanya rujukan bibliografis (*Kasyf azh-Zhunun* shamela.ws/book/2118/506,
*al-Budur al-Mudhiyyah* shamela.ws/book/819/662, *Mu‘jam al-Mathbu‘at*
shamela.ws/book/1242/975). Matn klasik dibedakan dari tahqiq, catatan kaki,
takhrij, dan syarah modern; bagian modern itu tidak disalin.

## Validasi paket ini

```bash
node tools/build.mjs         # lulus
node tools/validate.mjs      # lulus
node tools/build.mjs --check # lulus; build kedua idempoten
```

Katalog hanya entri Ta‘lim yang berubah statusnya menjadi “Muqaddimah dan Fasal 1–10 dapat dibaca”;
*Pembelaan Sokrates* selesai Bab 1–10, *Kriton* selesai Bab 1–5, *Phaidon*
Bab 1–2, dan *Al-Arba‘in* selesai Hadis 1–42 dipertahankan.
Unit terakhir menampilkan “Fasal berikutnya — Dalam penyiapan” tanpa tautan kosong.
Halaman belum hidup sebelum paket ini diunggah dan GitHub Pages terbit,
lalu diperiksa.

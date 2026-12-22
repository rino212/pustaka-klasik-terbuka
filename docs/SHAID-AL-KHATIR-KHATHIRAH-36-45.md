# Shaid al-Khatir — Khathirah 36–45

Kelanjutan *Shaid al-Khatir* (صيد الخاطر) karya Jamaluddin Abu al-Faraj
Abdurrahman bin Ali bin Muhammad al-Jauzi (Ibnu al-Jauzi, wafat 597 H).
Paket ini kumulatif: memuat keadaan Muqaddimah dan Khathirah 1–45
sehingga cukup diimpor sekali di atas `main` commit `e7719c3` yang sudah
memuat contoh pola Muqaddimah dan Khathirah 1–5; paket-paket sebelumnya
tidak perlu diimpor terpisah. Unit SHA-00 sampai SHA-25 tidak diubah
isinya. Audit sebelumnya ada di `docs/SHAID-AL-KHATIR-MUQADDIMAH-01-05.md`,
`docs/SHAID-AL-KHATIR-KHATHIRAH-06-15.md`, dan
`docs/SHAID-AL-KHATIR-KHATHIRAH-16-25.md`, dan `docs/SHAID-AL-KHATIR-KHATHIRAH-26-35.md`.

## Unit dan judul

Judul tiap khathirah adalah buatan penyunting edisi modern; Ibnu al-Jauzi
hanya membuka renungannya dengan kata *fashl*. Judul editorial Indonesia
proyek mengikuti makna judul penyunting dan tidak diklaim sebagai judul
penulis. Judul cetakan al-Khanji dan edisi lain yang berbeda dicatat pada
unit terkait. Kata syarah dihitung menurut cara validator.

| ID | Unit | Judul editorial | Judul penyunting Dar al-Qalam | Kata syarah |
|---|---|---|---|---:|

| SHA-36 | Khathirah 36 | Jangan Mengharamkan yang Baik yang Dihalalkan Allah | فصل: لا تحرموا طيبات ما أحل لكم | 1.010 |
| SHA-37 | Khathirah 37 | Jihad Nafsu adalah Jihad Terbesar | فصل: جهاد النفس أعظم الجهاد | 1.023 |
| SHA-38 | Khathirah 38 | Tertahannya Jawaban Doa | فصل: امتناع إجابة الدعاء | 1.005 |
| SHA-39 | Khathirah 39 | Orang yang Ditimpa Bala | فصل: من نزلت به بلية | 884 |
| SHA-40 | Khathirah 40 | Keutamaan Ilmu dan Manfaatnya | فصل: فضل العلم وفوائده | 958 |
| SHA-41 | Khathirah 41 | Ghuluw Sebagian Orang yang Berzuhud | فصل: في غلو بعض المتزهدين | 920 |
| SHA-42 | Khathirah 42 | Kemuliaan Manusia | فصل: شرف الإنسان | 930 |
| SHA-43 | Khathirah 43 | Makhluk Diketahui Secara Global. Pencipta Lebih Agung | فصل: إذا كانت بعض المخلوقات لا تُعْلَمُ إلا جملة فالخالق أجل وأعلى | 920 |
| SHA-44 | Khathirah 44 | Hidup Hanya Baik dengan Perbedaan di antara Hamba | فصل: إنما تصلح الحياة بالتفاوت بين العباد | 890 |
| SHA-45 | Khathirah 45 | Sebagian Hikmah Allah pada Tumbuhan | فصل: من حكمة الله في النبات | 873 |

Tiap unit memuat teks Arab lengkap berharakat (syair per bait),
transliterasi frasa penting, terjemahan Indonesia lengkap tulisan baru,
panel Syarah (makna global, syarah 5–6 frasa persis dari matn termasuk
harakat, faedah 6–7, penerapan pelajar muda, kesalahpahaman, rujukan
sekurang-kurangnya dua), 5 pelajaran untuk pelajar muda, tepat 3
pertanyaan refleksi, audit kutipan, audit sumber dan hak, label kualitas
"Draf AI yang disunting Ren, belum ditinjau ahli independen.", dan
status lisensi "Lisensi terjemahan dan syarah menunggu keputusan
proyek." Daftar isi menampilkan penanda "Khathirah berikutnya — Dalam
penyiapan" tanpa tautan kosong.

## Edisi dan URL

- Acuan utama: Maktabah Syamilah <https://shamela.ws/book/12028>, edisi
  Dar al-Qalam Damaskus cetakan pertama 1425 H/2004 M, penyunting Hasan
  as-Samahi Suwaidan (varian penulisan al-Masahi dicatat), 560 halaman.
  Khathirah 36 `book/12028/108`–`/111`; 37 `/112`–`/114`; 38
  `/115`–`/117`; 39–40 `/118`–`/121`; 41 `/122`–`/123`; 42
  `/124`–`/126`; 43 `/127`–`/128`; 44 `/129`–`/130`; 45 `/131`–`/132`;
  Khathirah 46 mulai `/133` (hanya batas, tidak dikerjakan).
- Keadaan akses dicatat jujur: Khathirah 36 dibuka langsung di Syamilah
  `/108`–`/111`, lalu `/112` terkena batas laju (429) dan tidak diulang;
  teks 37–40 dilengkapi dari cuplikan pencarian edisi Dar al-Qalam yang
  sama dibandingkan transkripsi al-Khanji/Wikisource dan tahqiq Amir bin
  Ali Yasin melalui transkripsi terbuka. Khathirah 41–45 dibuka langsung
  `/122`–`/133`; teks tahqiq Amir bin Ali Yasin di archive.org terkena
  429 dan tidak diulang, pembanding hanya melalui cuplikan transkripsi.
  Verifikasi visual halaman demi halaman untuk 37–40 masih diperlukan.
- Perbedaan redaksi dicatat pada `source_audit` tiap unit, tidak
  digabungkan diam-diam. Pengantar/catatan kaki penyunting tidak disalin;
  terjemahan dan syarah tulisan baru; harakat editorial.

## Takhrij penting

- Khathirah 36: QS al-Ma'idah 5:87 dan al-An'am 6:90; hadis *kullu
  'amalin laisa 'alaihi amruna fa-huwa radd* sahih (al-Bukhari 2697,
  Muslim 1718); kisah Juraij dan Dzul-Khuwaisyirah sahih; kisah tokoh
  zuhud lain penukilan tanpa sanad.
- Khathirah 37: "jihad terbesar" renungan penulis; hadis masyhur serupa
  dilabeli lemah, tidak diklaim sahih. Perumpamaan dalam matn dicatat apa
  adanya; syarah menegaskan bukan pembenaran kekerasan.
- Khathirah 38: hadis tergesa-gesa dalam berdoa sahih (Muslim 2735,
  al-Bukhari 6340), redaksi matn ringkasan; kisah Abu Yazid, al-Khawwash,
  dan mimpi Yahya al-Bakka' penukilan tanpa sanad.
- Khathirah 39: tidak ada ayat/hadis/atsar/syair dikutip lafaznya,
  dinyatakan terbuka. Khathirah 40: shalat Nabi sampai kaki bengkak sahih
  (al-Bukhari 1130, Muslim 2819); rangkaian teladan dan syair penutup
  penukilan tanpa sanad, sebagian tampak dibesar-besarkan.
- Khathirah 41: Abu 'Umair muttafaq 'alaih; kisah "hari susu"/hatif tidak
  terverifikasi dan penulis sendiri bersyarat; sebab-sebab yang diambil
  Nabi dicatat sumbernya. Khathirah 42: kisah Harut–Marut diperselisihkan
  dan dinilai lemah banyak peneliti, bukan dalil akidah; pengutamaan
  manusia atas malaikat pendapat yang diperselisihkan. Khathirah 43:
  perumusan sifat Allah disajikan sebagai pendapat penulis dalam masalah
  yang diperselisihkan, bukan fatwa. Khathirah 44–45 tanpa kutipan hadis;
  ungkapan retoris penulis dicatat bukan hadis.

## Belum terverifikasi

Harakat kata demi kata (editorial, belum ditinjau ahli); pembacaan
langsung Syamilah 37–40 sesudah 429 dan teks tahqiq Yasin di archive.org;
kisah/ucapan tokoh tanpa sumber independen; total sekitar 373 khathirah
(edisi lain 372).

Pesan commit yang disarankan: `Tambah Shaid al-Khatir Khathirah 26-45 dengan syarah mendalam`.

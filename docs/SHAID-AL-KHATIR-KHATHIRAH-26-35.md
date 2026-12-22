# Shaid al-Khatir — Khathirah 26–35

Kelanjutan *Shaid al-Khatir* (صيد الخاطر) karya Jamaluddin Abu al-Faraj
Abdurrahman bin Ali bin Muhammad al-Jauzi (Ibnu al-Jauzi, wafat 597 H).
Paket ini kumulatif: memuat keadaan Muqaddimah dan Khathirah 1–35
sehingga cukup diimpor sekali di atas `main` commit `e7719c3` yang sudah
memuat contoh pola Muqaddimah dan Khathirah 1–5; paket-paket sebelumnya
tidak perlu diimpor terpisah. Unit SHA-00 sampai SHA-25 tidak diubah
isinya. Audit sebelumnya ada di `docs/SHAID-AL-KHATIR-MUQADDIMAH-01-05.md`,
`docs/SHAID-AL-KHATIR-KHATHIRAH-06-15.md`, dan
`docs/SHAID-AL-KHATIR-KHATHIRAH-16-25.md`.

## Unit dan judul

Judul tiap khathirah adalah buatan penyunting edisi modern; Ibnu al-Jauzi
hanya membuka renungannya dengan kata *fashl*. Judul editorial Indonesia
proyek mengikuti makna judul penyunting dan tidak diklaim sebagai judul
penulis. Judul cetakan al-Khanji dan edisi lain yang berbeda dicatat pada
unit terkait. Kata syarah dihitung menurut cara validator.

| ID | Unit | Judul editorial | Judul penyunting Dar al-Qalam | Kata syarah |
|---|---|---|---|---:|

| SHA-26 | Khathirah 26 | Cinta kepada Sang Pencipta Menimbulkan Gelisah dan Rindu | فصل: محبة الخالق توجب قلقًا وشوقًا | 990 |
| SHA-27 | Khathirah 27 | Keterbatasan Akal Menjangkau Seluruh Maksud | فصل: قصور العقل عن درك جميع المطلوب | 995 |
| SHA-28 | Khathirah 28 | Faedah-Faedah Nikah | فصل: فوائد النكاح | 1.025 |
| SHA-29 | Khathirah 29 | Hukuman yang Disegerakan | فصل: العقاب العاجل | 976 |
| SHA-30 | Khathirah 30 | Amal Tersembunyi yang Ditampakkan Allah | فصل: قد يخفي الإنسان عمله فيظهره الله عليه | 983 |
| SHA-31 | Khathirah 31 | Kebodohan dan Hawa Menguasai Kebanyakan Manusia | فصل: غلبة الجهل والهوى على أكثر الناس | 1.044 |
| SHA-32 | Khathirah 32 | Bahaya Syahwat dan Buah Sabar Menahannya | فصل: آفات الشهوات وفوائد الصبر عنها | 985 |
| SHA-33 | Khathirah 33 | Hati Mengenal. tetapi Pemutusnya Banyak | فصل: القلب عارف والقواطع كثيرة | 1.004 |
| SHA-34 | Khathirah 34 | Apa yang Dilakukan Orang Bodoh yang Berlagak Zuhud | فصل: ما يفعله جهلة المتزهدين | 993 |
| SHA-35 | Khathirah 35 | Sebaik-baik Perkara adalah Pertengahannya | فصل: أفضل الأمور أوساطها | 1.001 |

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
  Khathirah 26 `book/12028/80`–`/81`; 27 `/82`–`/83`; 28 `/84`–`/89`;
  29 `/90`–`/92`; 30 `/93`–`/94`; 31 `/95`–`/98`; 32 `/99`–`/101`;
  33 `/102`–`/103`; 34 `/104`–`/106`; 35 `/107`; Khathirah 36 mulai
  `/108` (hanya batas).
- Keadaan akses dicatat jujur: Khathirah 26–30 dibaca langsung berurutan
  di Syamilah `/80`–`/94`; permintaan `/95` terkena batas laju (429),
  pembukaan langsung dihentikan dan tidak diulang. Teks Khathirah 31–35
  ditetapkan dari cuplikan terindeks Syamilah edisi yang sama dan cermin
  transkripsi edisi Dar al-Qalam (halaman cetak 68–77), dibandingkan
  transkripsi cetakan al-Khanji (1345 H/1927 M) dan edisi lain terbuka.
  URL `/101` dan `/105` adalah inferensi urutan dan dinyatakan belum
  terverifikasi pada unit terkait. Verifikasi visual halaman demi
  halaman Syamilah untuk 31–35 masih diperlukan.
- Perbedaan redaksi antar-edisi dicatat pada `source_audit` tiap unit dan
  tidak digabungkan diam-diam; bacaan yang tampak salah cetak pada satu
  edisi ditandai, bukan diam-diam dibetulkan tanpa catatan. Pengantar dan
  catatan kaki penyunting modern tidak disalin; terjemahan dan syarah
  tulisan baru proyek; harakat dilengkapi secara editorial.

## Takhrij penting

- Khathirah 28: hadis hakim dalam keadaan marah (al-Bukhari 7158, Muslim
  1717) dan makan malam sebelum Isya (al-Bukhari 5463, Muslim 559) sahih;
  riwayat *khadhra' ad-diman* lemah dan tidak sahih menurut ad-Daraquthni;
  riwayat Taurat dan ucapan hukama' tanpa sumber independen. Syarah
  menegaskan kedokteran penulis bukan pegangan medis masa kini dan
  nasihat berkonteks zaman (termasuk soal budak dan poligami) bukan fatwa.
- Khathirah 29: atsar Ibnu Abbas sanadnya dinilai sahih oleh sebagian
  pemeriksa; hadis anak panah beracun lemah/mudhtharib; *ash-shubhah
  tamna' ar-rizq* lemah; *yuharram ar-rizq bi adz-dzanb* diperselisihkan
  dan kalimatnya dinilai lemah; *idza amlaqtum fa-tajiru Allah* lafaznya
  tidak ditemukan; kisah-kisah tokoh tanpa verifikasi independen.
- Khathirah 31: atsar Umar bin Abdul Aziz redaksi persisnya tidak
  ditemukan di luar kitab ini; atsar "semoga Allah merahmati orang yang
  menghadiahkan aib kami" sanadnya lemah dan nisbahnya diperselisihkan.
- Khathirah 33: hadis *law lam tudznibu* sahih (Muslim 2749), ditegaskan
  bukan izin berbuat dosa. Khathirah 34: kisah Ka'b bin Malik dan Sa'd
  sahih; hadis Abu Bakr membawa seluruh hartanya hasan sahih; redaksi
  *kafa bi al-mar'i itsman* diperselisihkan, redaksi Muslim 996 sahih.
  Khathirah 35: "sebaik-baik perkara pertengahannya" kesimpulan penulis,
  tidak ditetapkan sebagai hadis sahih; klaim fisiologisnya kerangka
  kedokteran zamannya, bukan nasihat medis.
- Khathirah 26–27, 30, 32: kutipan/iqtibas ayat dicatat surah dan
  nomornya; unit tanpa kutipan langsung menyatakannya terbuka.

## Belum terverifikasi

Harakat kata demi kata (pelengkapan editorial, belum ditinjau ahli);
pembacaan langsung Syamilah Khathirah 31–35 sesudah 429; pembanding
cetakan al-Khanji/tahqiq Amir bin Ali Yasin bukan visual cetakan
langsung; sanad sebagian atsar dan nisbah syair; total kitab sekitar 373
khathirah (edisi lain 372).

Pesan commit yang disarankan: `Tambah Shaid al-Khatir Khathirah 26-35 dengan syarah mendalam`.

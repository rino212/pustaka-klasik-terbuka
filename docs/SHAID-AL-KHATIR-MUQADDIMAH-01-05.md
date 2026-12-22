# Shaid al-Khatir — Muqaddimah dan Khathirah 1–5 (Contoh Pola)

Paket contoh pola *Shaid al-Khatir* (صيد الخاطر) karya Jamaluddin Abu al-Faraj
Abdurrahman bin Ali bin Muhammad al-Jauzi (Ibnu al-Jauzi, wafat 597 H) untuk
dinilai sebelum kelanjutan dikerjakan. Paket ini hanya memuat muqaddimah
penulis dan lima khathirah pertama; khathirah 6 dan seterusnya belum
dikerjakan. Basis paket adalah `main` commit `d6ad3ce` ("Tambah Phaidon
Bab 7-9 dan selesaikan Ta'lim Fasal 6-13").

## Unit dan judul

Judul tiap khathirah adalah buatan penyunting edisi modern; Ibnu al-Jauzi
hanya membuka renungannya dengan kata *fashl*. Judul editorial Indonesia
proyek mengikuti makna judul penyunting dan tidak diklaim sebagai judul
penulis. Kata syarah dihitung menurut cara validator (makna global + syarah
per frasa + faedah + penerapan pelajar muda + kesalahpahaman).

| ID | Unit | Judul editorial | Judul penyunting Dar al-Qalam | Kata syarah |
|---|---|---|---|---:|
| SHA-00 | Muqaddimah | Mengikat Buruan Pikiran | المقدمة | 972 |
| SHA-01 | Khathirah 1 | Mengapa Nasihat Cepat Hilang? | المواعظ والسامع | 1.147 |
| SHA-02 | Khathirah 2 | Tarikan Tabiat ke Dunia | جواذب الطبع كثيرة | 1.066 |
| SHA-03 | Khathirah 3 | Melihat Akhir Sejak Awal | من عاين الأمور بعين بصيرته | 1.108 |
| SHA-04 | Khathirah 4 | Menjaga Diri dari Tipu Dunia | التفكر في عواقب الدنيا | 1.096 |
| SHA-05 | Khathirah 5 | Jangan Dekati Pintu Fitnah | مقاربة الفتنة | 1.037 |

Judul penyunting cetakan lama al-Khanji berbeda untuk kelima khathirah:
"تفاوت الناس في تقبل المواعظ", "جواذب النفس بين الدنيا والآخرة",
"البصر في العواقب", "متاع الغرور", dan "الحذر طريق السلامة" (sebagian
transkripsi menulis الحزر, tampak salah baca). Perbedaan itu dicatat pada
unit terkait.

Tiap unit memuat teks Arab lengkap berharakat (syair per bait),
transliterasi frasa penting, terjemahan Indonesia lengkap tulisan baru,
panel Syarah (makna global, syarah 5–6 frasa persis dari matn termasuk
harakat, faedah, penerapan pelajar muda, kesalahpahaman, 3 rujukan),
5 pelajaran untuk pelajar muda, tepat 3 pertanyaan refleksi, audit kutipan,
audit sumber dan hak, label kualitas "Draf AI yang disunting Muse, belum
ditinjau ahli independen.", dan status lisensi "Lisensi terjemahan dan
syarah menunggu keputusan proyek."

## Edisi dan URL yang dibuka

- Acuan utama: Maktabah Syamilah <https://shamela.ws/book/12028>, edisi
  Dar al-Qalam Damaskus cetakan pertama 1425 H/2004 M, penyunting Hasan
  as-Samahi Suwaidan, 560 halaman, penomoran sesuai cetakan. Kartu kitab di
  `book/12028`; pengantar penyunting mulai `book/12028/5`; muqaddimah
  penulis `book/12028/21` (hlm. cetak 23); Khathirah 1 `book/12028/22`–`/23`;
  Khathirah 2 `/24`; Khathirah 3 `/25`; Khathirah 4 `/26`;
  Khathirah 5 `/27`–`/28`; Khathirah 6 mulai `/29` (dibuka hanya untuk
  memastikan batas Khathirah 5). Di akhir edisi ini ada lampiran *Laftat
  al-Kabad ila Nashihah al-Walad*; lampiran itu tidak dimasukkan.
- Pembanding yang diperiksa melalui transkripsi/hasil pencarian terbuka:
  cetakan lama al-Khanji 1345 H/1927 M (disebut dalam pengantar Dar al-Qalam
  berdasarkan tiga naskah: al-Ahmadiyah, al-Mishriyah, dan naskah India;
  456 halaman) dan tahqiq Amir bin Ali Yasin, Dar Ibnu Khuzaimah Riyadh,
  cetakan kedua 1419 H/1998 M. Pemeriksaan pembanding bukan pembukaan visual
  penuh kedua cetakan itu.
- Pengantar penyunting, catatan kaki, dan takhrij editor modern tidak
  disalin. Terjemahan dan syarah adalah tulisan baru proyek. Teks Syamilah
  tidak berharakat penuh; harakat dilengkapi secara editorial dan dinyatakan
  pada tiap unit.
- Total kitab sekitar 373 khathirah dalam penomoran edisi Dar al-Qalam
  (daftar isi edisi itu berakhir pada khathirah 373 sebelum lampiran *Laftat
  al-Kabad*); hitungan edisi lain dapat berbeda, ada yang menyebut 372 fasal.

## Perbedaan redaksi yang dicatat

Perbedaan berikut dicatat apa adanya pada unit terkait dan tidak digabungkan
diam-diam:

- Muqaddimah: hadis "قيدوا العلم بالكتابة" dalam matn; lafaz lain
  "بالكتاب". Frasa "قال الشيخ الإمام العالم…" adalah keterangan
  penyalin/edisi, bukan ucapan penulis tentang dirinya.
- Khathirah 2: Syamilah/Dar al-Qalam menulis "بالتغريب" yang tampak salah
  cetak; cetakan lain "بالترغيب" dan bacaan itu yang dipakai. "ثم هي من
  خارج": catatan kaki edisi menyebut dua naskah demikian dan mungkin
  "ثم هو"; cetakan lama tanpa "ثم هي" kedua.
- Khathirah 3: Dar al-Qalam "بالأسلم"; edisi lain "بالألم" dan bacaan itu
  dipakai karena sejalan dengan "بالنصب".
- Khathirah 4: edisi lain "من تفكر بعواقب الدنيا" berbanding acuan
  "في عواقب"; syair "بعدهم والقبر" berbanding "بعدك والقبر".

## Takhrij dan audit kutipan

Ibnu al-Jauzi masyhur kritis hadis (*al-Maudhu'at*), tetapi dalam renungan
ia kadang menukil riwayat lemah atau kisah tanpa sanad; audit di bawah apa
adanya dan tidak mengklaim sahih tanpa bukti. Syarah menjaga suara renungan
personal penulis, membedakan pengalaman pribadi, nasihat umum, dan hukum;
renungan tidak dijadikan fatwa.

- Muqaddimah, hadis "قيدوا العلم بالكتابة": diriwayatkan dari Anas
  (ad-Darimi, al-Hakim, ath-Thabarani, al-Khathib) dan Abdullah bin Amr
  (al-Hakim, al-Baihaqi); kedudukannya diperselisihkan. Al-Hakim mensahihkan
  sebagian jalur dan catatan penyunting menyebut disetujui adz-Dzahabi,
  tetapi al-Hakim sendiri menyatakan riwayat Anas yang sahih adalah mauquf
  dari ucapan Anas dan yang marfu' dari jalan tidak mu'tamad; Ibnu al-Jauzi
  menukilnya dari beberapa jalur dan berkata *la yasihh*; al-Albani
  mensahihkannya dalam *Shahih al-Jami'* no. 4434 dengan gabungan jalur.
  Makna menulis ilmu didukung hadis sahih lain, misalnya al-Bukhari
  no. 112–113. Tidak diklaim mutlak sahih.
- Khathirah 1: ucapan Hanzhalah "نافق حنظلة" adalah potongan hadis sahih
  Muslim no. 2750 dari Hanzhalah al-Usaidi; Nabi ﷺ menjawab "ساعة وساعة".
  Perumpamaan sunbulah sejalan hadis Anas "مثل المؤمن مثل السنبلة تميل
  أحيانا وتقوم أحيانا" (Abu Ya'la no. 3080, al-Bazzar no. 7217; al-Albani
  menilai sanadnya jayyid dalam *ash-Shahihah* no. 2284, al-Haitsami mencatat
  kelemahan sebagian perawi jalur lain), tetapi Ibnu al-Jauzi tidak
  menisbatkannya sebagai hadis; itu perumpamaannya. *Shafwan* adalah batu
  licin, bergema dengan perumpamaan QS al-Baqarah 2:264, bukan kutipan ayat.
- Khathirah 2: tidak ada hadis/ayat dikutip langsung; "الوعيد في القرآن"
  adalah isyarat umum ancaman Al-Qur'an, bukan kutipan ayat tertentu.
- Khathirah 3: tidak ada hadis/ayat langsung; "فليت الذنوب إذا تخلت خلت"
  adalah ungkapan penulis dengan jinās, bukan hadis; *hanzhal* tanaman
  sangat pahit.
- Khathirah 4: "والله أحق أن تخشاه" adalah frasa Qur'ani yang bergema
  dengan QS al-Ahzab 33:37 dan at-Taubah 9:13, bukan kutipan ayat utuh. Dua
  bait "كأنك لم تسمع بأخبار من مضى…" dan bait "وكيف تنام العين وهي
  قريرة…" penyairnya tidak disebut penulis dan belum terverifikasi; ditulis
  tidak diketahui dan tidak dinisbatkan. "كم رأيت صاحب منزل…" adalah
  pengamatan penulis, bukan kisah bernama.
- Khathirah 5: kisah Hamzah dan Wahsyi adalah peristiwa Uhud yang masyhur;
  riwayat Wahsyi ada dalam Shahih al-Bukhari no. 4072, Kitab al-Maghazi.
  Penulis hanya mengisyaratkan; detail di luar matn tidak ditambah tanpa
  label. Syair tiga bait dinisbatkan catatan kaki penyunting Dar al-Qalam
  kepada Ibnu al-Hariri dalam *Dzamm al-Hawa* hlm. 103; terverifikasi mandiri pada *Dzamm al-Hawa* hlm. 103 (redaksi bait ketiga berbeda di sebagian sumber syair al-Hariri). Makna "jangan
  mendekati pagar larangan" didukung hadis "من حام حول الحمى" (al-Bukhari
  no. 52, Muslim no. 1599), tetapi hadis itu bukan kutipan matn.

## Berkas dibuat dan diubah

Baru:

- `content/khazanah-islam/books/shaid-al-khatir.json` (metadata kitab,
  `section_label` "Khathirah", `unit_numbering` "section")
- `content/khazanah-islam/matn/shaid-al-khatir/sha-00.json` sampai
  `sha-05.json` (ID SHA-00 sampai SHA-05)
- `baca/shaid-al-khatir.html` (daftar isi; penanda "Khathirah berikutnya —
  Dalam penyiapan" tanpa tautan kosong)
- `baca/shaid-muqaddimah.html`, `baca/shaid-khathirah-01.html` sampai
  `baca/shaid-khathirah-05.html` (hasil generator)
- `docs/SHAID-AL-KHATIR-MUQADDIMAH-01-05.md` (dokumen ini)

Diubah:

- `content/catalog.json` (satu entri baru `shaid-al-khatir`, Khazanah Islam,
  kategori Tazkiyah/Renungan, status "Muqaddimah dan Khathirah 1–5 dapat
  dibaca"; entri buku lain tidak berubah)
- `tools/build.mjs` (generalisasi generik label bagian kitab matn:
  `section_label` bawaan "Fasal", `unit_numbering: "section"` agar label
  tampil "Khathirah 1" bukan "Khathirah 1.1", penanda bagian berikutnya pada
  daftar isi kitab belum selesai dan navigasi unit terakhir)
- `tools/validate.mjs` (`fasal_number` unit matn bilangan bulat ≥ 0, tidak
  lagi dibatasi 0–13)
- `index.html`, `assets/app.js`, `data/books.json` (hasil generator)
- `README.md`, `docs/ROADMAP.md` (status dan rujukan dokumen ini)

Halaman Ta'lim tidak berubah oleh generalisasi generator (label bawaannya
tetap "Fasal" dan kitabnya selesai), dan status katalog buku lain tidak
mundur: Sokrates selesai Bab 1–10, Kriton selesai Bab 1–5, Phaidon
Bab 1–9, Arba'in selesai Hadis 1–42, Ta'lim selesai Muqaddimah dan
Fasal 1–13, Al-Hikam dan Bidayatul Hidayah kurasi awal.

## Validasi

- `node tools/build.mjs` — lulus (149 berkas ditulis dari `content/`).
- `node tools/validate.mjs` — lulus (katalog, buku, bab, hadis, unit matn,
  halaman, ID paragraf, dan tautan relatif).
- `node tools/build.mjs --check` — lulus (149 berkas hasil mutakhir).
- Build kedua idempoten: tidak ada perubahan tambahan sesudah build pertama.
- Keenam JSON unit valid, 34 kunci skema sama dengan unit matn Ta'lim,
  setiap frasa syarah terverifikasi potongan persis `arabic_vocalized`
  termasuk harakat, pelajaran pelajar muda 5 butir, refleksi tepat 3,
  faedah 6–7 butir, frasa syarah 5–6, rujukan 3 per unit.

## Skala kelanjutan

Kitab ini sekitar 373 khathirah, jauh lebih besar daripada Ta'lim (13 fasal)
dan Arba'in (42 hadis), tetapi tiap khathirah umumnya pendek dan berdiri
sendiri sehingga pola per unit yang sama dapat diteruskan. Usulan
pengelompokan bila pola contoh ini cocok: paket per 10 khathirah
(6–15, 16–25, dan seterusnya) sebagai ZIP kumulatif siap impor sekali,
sehingga sekitar 37 paket untuk menamatkan kitab. Khathirah yang sangat
panjang dapat dipecah menjadi beberapa unit dalam satu khathirah bila perlu,
dengan penomoran unit mengikuti skema yang ada. Kelanjutan menunggu
penilaian pola contoh ini; khathirah 6 dan seterusnya belum dikerjakan.

## Belum terverifikasi

- Harakat kata demi kata adalah pelengkapan editorial atas teks Syamilah yang
  tidak berharakat penuh; belum ditinjau ahli independen.
- Pembanding cetakan al-Khanji dan tahqiq Amir bin Ali Yasin diperiksa
  melalui transkripsi/hasil pencarian terbuka, bukan pembukaan visual penuh
  kedua cetakan.
- Penyair dua bait pada Khathirah 4 belum terverifikasi dan ditulis tidak
  diketahui.
- Nisbah syair Khathirah 5 kepada Ibnu al-Hariri terverifikasi mandiri pada *Dzamm al-Hawa* hlm. 103.
- Hitungan total khathirah berbeda antar-edisi (sekitar 373 pada edisi
  acuan; ada yang menyebut 372 fasal).

## Pesan commit saran

```text
Tambah contoh pola Shaid al-Khatir Muqaddimah dan Khathirah 1-5 dengan syarah mendalam
```

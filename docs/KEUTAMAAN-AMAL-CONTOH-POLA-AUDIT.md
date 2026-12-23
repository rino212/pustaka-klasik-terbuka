# Audit Contoh Pola Keutamaan Amal

Sumber diaudit: `workspace/user/files/Pustaka-Klasik-Terbuka-Keutamaan-Amal-Contoh-Pola.zip`
(43 KB; diekstrak ke `ekstrak/`). Hanya paket contoh pola ini yang diaudit —
tidak ada paket rentang lain yang diimpor. Staging
`frankenstein1316-hikam116270-staging` tidak diubah dan tidak ada push.

## Vonis

**LOLOS BERSYARAT sebagai contoh pola** — setelah koreksi di folder `siap/`
diterapkan (koreksi sudah diterapkan pada file `siap/`). Paket apa adanya
belum lolos karena satu klaim lafaz keliru dan beberapa ketidakkonsistenan
di bawah. Syarat lanjutan sebelum produksi massal: keputusan Rino atas pola
ini, total ±10 unit per tema (±90 unit), dan ritme 10 unit per paket —
ketiganya masih usulan paket, belum keputusan.

## Kedudukan hak cipta (wajib dinyatakan jelas)

Buku ini **bukan teks, terjemahan, seleksi, atau susunan *Fadhail A'mal*
karya Muhammad Zakariya al-Kandahlawi** (wafat 1982), yang masih berhak
cipta. Ini **susunan proyek Pustaka Klasik Terbuka sendiri** dari sumber
klasik domain publik: matn unit diambil dari Al-Qur'an dan *Shahih
al-Bukhari*/*Shahih Muslim*, berpandu pada seleksi klasik *Riyadhus
Shalihin* karya an-Nawawi dan *at-Targhib wa at-Tarhib* karya al-Mundziri
sebagai pembanding tema dan metode targhib. Sembilan temanya (Kisah
Sahabat, Salat, Tabligh/Dakwah, Dzikir, Al-Qur'an, Ramadan, Shalawat,
Sedekah, Haji) hanya terinspirasi sembilan buku *Fadhail A'mal*.

Pemeriksaan klaim di paket: BACA-DULU, docs, metadata buku
(`author`/`author_name` "Susunan Pustaka Klasik Terbuka", `rights_audit`,
`rights_status`), dan keenam unit (intro + `source_audit.rights`) sudah
menyatakan hal itu dengan jelas. Kekurangannya: *Riyadhus Shalihin* tidak
disebut sama sekali di 4 dari 6 unit (KEA-01.01, 02.01, 02.02, 02.03), dan
redaksi metadata lama bisa dibaca seolah matn disalin dari *Riyadhus
Shalihin*/*at-Targhib*, padahal matn unit terbukti dari Shahihain. Koreksi
di `siap/`: kalimat baku ditambahkan ke `source_audit.rights` tiap unit dan
deskripsi/`source_name` metadata diluruskan menjadi "berpandu … sebagai
pembanding tema dan metode; matn unit dari sumber klasik yang disebut".
Jangan mengklaim matn diambil dari *Riyadhus Shalihin*/*at-Targhib* pada
unit yang sumbernya Shahihain.

## Hasil periksa isi

| ID | Syarah (kata) | Frasa persis matn | Faedah | Rujukan | Takhrij/derajat |
|---|---:|---|---:|---:|---|
| KEA-00 | 840 | 6/6 | 7 | 4 | QS Muhammad 47:19 + hadis niat sahih muttafaq 'alaih (Bukhari 1, Muslim 1907) |
| KEA-01.01 | 855 | 6/6 | 7 | 4 | QS al-Ankabut 29:2–3 + hadis Khabbab sahih Bukhari 3612 |
| KEA-01.02 | 833 | 6/6 | 7 | 4 | Hadis itsar sahih muttafaq 'alaih (Bukhari 3798, Muslim 2054) + QS al-Hasyr 59:9 |
| KEA-02.01 | 844 | 6/6 | 7 | 4 | Hadis sungai sahih muttafaq 'alaih (Muslim 667, Bukhari 528), syarat Muslim 233 + QS Hud 11:114 |
| KEA-02.02 | 829 | 6/6 | 7 | 3 | 27 derajat muttafaq 'alaih (Bukhari 645, Muslim 650), varian 25 derajat Bukhari 646, langkah Muslim 666 — semua sahih |
| KEA-02.03 | 851 | 6/6 | 7 | 3 | QS al-Mu'minun 23:1–2 + potongan ihsan hadis Jibril sahih Muslim 8 (dinyatakan terbuka sebagai potongan) |

- Kata syarah dihitung dengan rumus validator staging (makna global +
  penjelasan 6 frasa + benefits + youth_application + misconceptions);
  semua ≥650. Tiap unit: 6 frasa `arabic_phrase` persis substring matn,
  benefits 7, youth_application 4, misconceptions 5, lessons 5,
  reflection 3, references klasik bernama 3–4 (Fath al-Bari, Syarh Shahih
  Muslim an-Nawawi, Dalil al-Falihin, at-Targhib al-Mundziri, Ihya'
  al-Ghazali, Tafsir Ibnu Katsir, Umdat al-Qari) dirujuk ringkas
  ber-atribusi tanpa nomor halaman karangan.
- Takhrij jujur: contoh pola seluruhnya sahih (prioritas sahih/hasan
  terpenuhi); tidak ada hadis dhaif dalam contoh ini. Metode pelabelan
  dhaif (dilabeli, tidak dijadikan janji pahala, maudhu' tidak dijadikan
  dalil) dinyatakan di KEA-00 dan docs — pola ini wajib dipertahankan bila
  unit lanjutan memakai riwayat dhaif. Varian lafaz (25 vs 27 derajat,
  identitas sahabat Anshar yang diperselisihkan, syarat menjauhi dosa
  besar, perbedaan mazhab soal hukum jamaah) dicatat apa adanya.
- Arab berharakat editorial lengkap (rasio tanda harakat/huruf ±0,78–0,87),
  terjemahan Indonesia tulisan baru selaras matn. Harakat belum ditinjau
  ahli independen — dinyatakan di tiap unit.
- Label persis di metadata dan tiap unit: "Draf AI disunting Ren, belum
  ditinjau ahli independen." Lisensi: "Lisensi terjemahan dan syarah
  menunggu keputusan proyek."

## Koreksi yang diterapkan di `siap/`

1. **KEA-00, klaim lafaz keliru (wajib):** draf memotong frasa «فَمَنْ
   كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ
   وَرَسُولِهِ» dari hadis niat lalu menyebutnya "riwayat pembuka Bukhari
   no. 1 yang ringkas" — padahal Bukhari 1 memuat frasa itu. Matn Arab dan
   terjemahan dipulihkan utuh; `quotation_audit.wording_note` diluruskan
   dan mencatat pemulihan ini.
2. **KEA-01.02, harakat salah:** وَأَصْبَحِي سِرَاجَكِ → وَأَصْبِحِي
   سِرَاجَكِ (bentuk perintah; transliterasi unit sendiri sudah aṣbiḥī).
3. **Judul fasal tak berharakat:** `fasal_title_arabic` KEA-01.02/02.01/
   02.02/02.03 dan `title_arabic` fasals metadata diberi harakat
   (قِصَصُ الصَّحَابَةِ، فَضْلُ الصَّلَاةِ، dst.), menyamai KEA-00/01.01.
4. **KEA-02.03:** ayat diberi penanda ﴿…﴾ menyamai unit lain.
5. **Klaim Riyadhus Shalihin/at-Targhib** diperkuat dan diluruskan seperti
   di atas (tiap unit + metadata).
6. **Duplikasi label daftar isi:** `fasals[].title_id` "Tema 3 — …" akan
   tampil "Tema 3 — Tema 3 — …" oleh generator staging; awalan "Tema N —"
   dibuang dari `title_id` fasals (nomor tema tetap dari `number`).
7. **`unit_numbering: "section"` dibuang** (diganti `"unit"`): dengan
   "section", kedua unit Tema 1 sama-sama berlabel "Tema 1" di daftar
   isi/navigasi; sekarang tampil "Tema 1.1", "Tema 1.2", dst. selaras ID
   KEA-01.01. `section_label: "Tema"` dipertahankan.
8. Ejaan nama diseragamkan: "Maulana Muhammad Zakariyya" →
   "Muhammad Zakariya al-Kandahlawi" (intro KEA-00).

## Kesesuaian skema dengan staging

Dibandingkan dengan unit matn staging
`content/khazanah-islam/matn/al-hikam-ibn-athaillah/hik-01.json` dan
metadata `content/khazanah-islam/books/al-hikam-ibn-athaillah.json`:

- Keenam unit mempunyai himpunan kunci **persis sama** dengan unit
  al-Hikam (tidak ada kunci hilang/lebih), termasuk struktur `syarah`
  (global_meaning, phrase_sections, benefits, youth_application,
  misconceptions, references) dan `source_audit` (text_basis, shamela_urls,
  shamela_role, rights, original_writing). `mode_key`/`done_key`
  `pkt-kea-*` konsisten; `fasal_number` 0–2, `unit_number` mulai 1
  (KEA-00 = fasal 0 unit 1, sama seperti BID-00/SHA-00 di staging).
- Metadata buku mengikuti skema buku matn staging (fasals, section_label,
  rights/quality/license); fasals memuat Pengantar + 9 tema, Tema 3–9
  "Dalam penyiapan" tanpa unit — generator menampilkannya sebagai baris
  "Dalam penyiapan", bukan tombol Baca.
- **Uji nyata:** file `siap/` + entri katalog usulan diimpor ke salinan
  sekali pakai staging di `/tmp/kea-test`, lalu `node tools/build.mjs` dan
  `node tools/validate.mjs` **lulus**; halaman `baca/keutamaan-amal.html`
  dan 6 halaman unit terbentuk, daftar isi menampilkan Tema 1.1–2.3 dan
  Tema 3–9 dalam penyiapan tanpa duplikasi label. Staging asli tidak
  disentuh.

## File siap impor selektif

- `siap/content/khazanah-islam/books/keutamaan-amal.json`
- `siap/content/khazanah-islam/matn/keutamaan-amal/kea-00.json`,
  `kea-01-01.json`, `kea-01-02.json`, `kea-02-01.json`, `kea-02-02.json`,
  `kea-02-03.json`
- `entri-katalog-usulan.json` — satu entri untuk ditambahkan ke array
  `books` di `content/catalog.json` (author "Susunan Pustaka Klasik
  Terbuka", original فضل الأعمال, read_label "Baca", read_url
  `baca/keutamaan-amal.html`, quality_status "Draf AI disunting Ren").
  `data/books.json`/`assets/app.js` dihasilkan generator — jangan diedit
  manual. Impor hanya file-file ini; jangan impor katalog/index/HTML utuh
  dari paket mana pun.

## Belum terverifikasi / catatan kejujuran

- Harakat kata demi kata bersifat editorial, belum ditinjau ahli
  independen (label kualitas menyatakan ini).
- Sebagian nomor/lafal pembanding hanya terverifikasi lewat hasil
  pencarian, bukan halaman matn yang dibuka: Muslim 2054 (KEA-01.02),
  Bukhari 528 dan Muslim 233 (KEA-02.01) — dinyatakan apa adanya di
  `source_audit` unit masing-masing; URL Syamilah persis yang dibuka
  tercatat per unit.
- Rujukan syarah klasik dirujuk ringkas tanpa halaman cetak persis.
- Total ±90 unit dan ritme 10 unit per paket masih usulan menunggu
  keputusan Rino; contoh pola ini baru membuktikan pola 6 unit.

# Audit Contoh Pola Al-Hikam — Hikmah 1–5

Paket: `Pustaka-Klasik-Terbuka-Al-Hikam-Contoh-Pola.zip` (9 berkas).
Basis pembanding: staging `marcus810-bidayah643-staging` (unit matn
Bidayatul Hidayah/Shaid al-Khatir, `tools/validate.mjs`, `tools/build.mjs`).
Hasil audit di folder ini HANYA: 5 unit + 1 metadata buku baru (struktur
relatif `content/...` dipertahankan) + catatan ini. Katalog/generator
staging tidak diubah, tidak ada push.

## Vonis: POLA LOLOS

- Isi paket hanya berkas baru: 5 unit
  `content/khazanah-islam/matn/al-hikam-ibn-athaillah/hik-01..05.json`,
  metadata buku baru `content/khazanah-islam/books/al-hikam-ibn-athaillah.json`,
  plus docs/catatan impor dan duplikat entri fasals. Tanpa
  katalog/index/HTML/README/ROADMAP/app.js, tanpa unit lama — tidak ada
  risiko regresi. Slug cocok entri katalog staging yang masih
  "Kurasi awal" (`al-hikam-ibn-athaillah`, tanpa tombol Baca).
- Struktur unit identik persis unit matn selesai (32 field sama dengan
  BID-43): intro, `arabic_vocalized`, transliterasi, terjemahan lengkap,
  syarah (makna global, 6 `phrase_sections`, 7 faedah, 4 penerapan muda,
  5 kesalahpahaman/pagar, 3 rujukan), 5 pelajaran, 3 pertanyaan refleksi,
  `quotation_audit`, `source_audit`, label
  "Draf AI disunting Ren, belum ditinjau ahli independen."
- Syarah (rumus validator): Hikmah 1–5 = 775/789/752/843/866 kata,
  semua ≥650 dan cocok tabel docs paket. Keenam frasa Arab tiap unit
  terbukti substring persis `arabic_vocalized`.
- Metadata buku: `completed:false`, `section_label:"Hikmah"`,
  `unit_numbering:"section"`, fasals 1–5 saja (daftar isi generator akan
  menampilkan "Hikmah berikutnya — Dalam penyiapan"), status
  "Contoh pola: Hikmah 1–5 dapat dibaca". Judul per hikmah dinyatakan
  judul editorial proyek. Font Arab Scheherazade New sudah dari
  `assets/reader.css` staging (`.matn-arabic`), bukan urusan unit.

## Matn, sumber, takhrij — terverifikasi audit ini

- Matn Hikmah 1–5 cocok kata demi kata (tanpa harakat) dengan transkripsi
  OpenITI yang disebut paket: edisi Dar al-Iman Damaskus cetakan pertama
  1406 H/1986 M, editor Muhammad Abd ar-Rahim (metadata OpenITI cocok;
  hikmah 1–5 di awal matn sebelum penanda `PageV01P282`). Harakat
  editorial lengkap dan benar secara i'rab pada kelima hikmah.
- Pembanding Iqazh al-Himam Ibnu Ajibah (ar.lib.eshia.ir/12709/1/633)
  dibuka: Hikmah 1–5 di hlm. 26/31/35/36/39 persis seperti diklaim;
  daftar isi yang sama mengonfirmasi total 264 hikmah, al-makatabat
  mulai 265, al-munajat mulai 330, penomoran pensyarah berakhir 435.
- Varian jujur: Hikmah 1 bentuk jamak *min 'alamat* di sebagian riwayat
  dicatat; Hikmah 4 tambahan *anta* memang ada di daftar isi Iqazh
  al-Himam ("…لا تقم به أنت لنفسك") dan dicatat, matn utama tanpa *anta*
  mengikuti OpenITI.
- Syamilah: pencarian audit ini menguatkan klaim paket — tidak ada edisi
  matn Al-Hikam mandiri di shamela.ws; yang muncul rujukan bibliografis
  (*Kasyf azh-Zhunun* shamela.ws/book/2118) dan fatwa. `shamela_urls:[]`
  dengan penjelasan di `shamela_role` adalah jujur, dan validator matn
  memang mengizinkan array kosong asal dinyatakan.
- Takhrij: Hikmah 1–5 memang tidak mengutip ayat/hadis langsung;
  `quotation_audit` menyatakan itu eksplisit dan hanya mencatat gema
  makna (az-Zumar 39:53; ath-Thalaq 65:3; Hud 11:6) sebagai gema, bukan
  kutipan/sumber lafaz. Pagar tasawuf kuat di intro + misconceptions:
  bukan fatwa, tawakal/tajrid/takdir bukan meninggalkan usaha,
  perencanaan, pengobatan, nafkah keluarga; bukan fatalisme; perbedaan
  ulama soal ungkapan sufi dihormati. Syarah klasik (Ibnu Abbad ar-Rundi
  w. 792 H, Ibnu Ajibah w. 1224 H, asy-Syarnubi) dirujuk ringkas dengan
  atribusi, tidak disalin; syarah modern berhak cipta tidak dipakai.

## Koreksi kecil yang diterapkan pada file hasil audit

1. HIK-04/05: `fasal_title_id` unit dan entri fasals metadata buku
   diselaraskan ke `title_id` unit + catatan judul editorial (sebelumnya
   "Melepas pengaturan yang bukan bagianmu"/"Tanda padamnya mata hati",
   berbeda dari judul unit dan tabel docs; HIK-01..03 sudah selaras).
2. HIK-04/05: `source_name` dan `rights_status` diselaraskan ke redaksi
   lengkap HIK-01..03 (menyebut pembanding Iqazh al-Himam/asy-Syarnubi).
3. Kelima unit: judul rujukan pertama dilengkapi menjadi
   *Ghayts al-Mawahib al-'Aliyyah fi Syarh al-Hikam al-'Atha'iyyah*.
4. HIK-05: kasrah hamzah washal editorial ditambah
   (اِجْتِهَادُكَ، اِنْطِمَاسِ) di matn, judul Arab, frasa syarah, dan
   fasals metadata — konsisten dengan الِاعْتِمَادِ di HIK-01; frasa
   syarah tetap substring persis.
5. HIK-01..03: transliterasi dilengkapi kalimat utuh di depan glosarium
   frasa (seperti HIK-04/05), agar pola transliterasi seragam.
6. HIK-02: kalimat spekulatif soal varian penyalinan diganti pernyataan
   jujur "tidak dicatat varian lafaz lain pada acuan yang dibuka".
7. Metadata buku: "menunggu keputusan Rino" → "menunggu keputusan proyek"
   (deskripsi tampil ke pembaca).

## Uji integrasi (salinan staging di /tmp, staging asli tidak disentuh)

File hasil audit dimasukkan ke salinan staging + entri katalog diperbarui
seperlunya di salinan itu: `node tools/build.mjs` menulis 659 file
(termasuk `baca/al-hikam-ibn-athaillah.html` dan `al-hikam-01..05.html`),
`node tools/validate.mjs` **lulus**. Daftar isi menampilkan Hikmah 1–5 +
"Hikmah berikutnya — Dalam penyiapan".

## Keterbatasan terbuka / keputusan yang ditunggu

- Pilihan pola lanjutan belum diputuskan: Opsi A satu hikmah satu unit
  (±264 unit + makatabat/munajat) atau Opsi B kelompok 5 hikmah
  (±53 unit). Contoh ini per hikmah; metadata fasals baru 1–5, jadi
  impor contoh ini tidak mengunci pilihan — tetapi fasals/daftar isi
  harus diperluas mengikuti opsi yang dipilih.
- Halaman cetak persis edisi Dar al-Iman untuk Hikmah 1–5 belum
  terverifikasi (hanya "sebelum PageV01P282"); belum ada pembanding cetak
  independen visual; harakat belum ditinjau ahli independen (sudah
  dinyatakan di label kualitas).
- Sebagian rujukan syarah klasik bertumpu daftar isi/cuplikan terindeks,
  bukan pembacaan halaman syarah penuh per hikmah — dinyatakan apa
  adanya di paket; syarah proyek adalah tulisan baru.
- Saat menggabungkan katalog nanti, selaraskan judul/pengarang kartu:
  katalog staging "Al-Hikam" / "Ibn ‘Atha’illah as-Sakandari" vs metadata
  buku "Al-Hikam al-Atha'iyyah" / "Ibnu Atha'illah as-Sakandari"
  (subjudul kartu: pengarang — الحكم العطائية), dan perbarui
  status/source/rights/quality dari "Kurasi awal/Belum diterjemahkan".
- Lisensi terjemahan/syarah menunggu keputusan proyek (sudah dicatat di
  metadata, sama seperti kitab lain).

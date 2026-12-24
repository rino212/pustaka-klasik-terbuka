# Audit Al-Fisal Bab 1.325–1.344

Basis staging `barnabas149160-fisal305324-staging` (commit ecd149a, katalog 25, Barnabas
1–160, Al-Fisal Muqaddimah + 1.1–1.324, upload_order Al-Fisal 69/Barnabas 68) disalin ke
`barnabas161172-fisal325344-staging`. Dua paket pengguna
(`Pustaka-Klasik-Terbuka-Al-Fisal-01.325-01.334.zip` dan `...01.335-01.344.zip`) diaudit
dan diimpor selektif: tepat 20 unit baru 1.325–1.344. Katalog/metadata utuh paket dan
`entri-metadata-*.json` tidak diimpor; hanya entri unit baru serta status/range terbaru
yang diterapkan pada katalog/metadata basis. Bab Barnabas tidak dibuat/disentuh di bagian
ini, tidak ada push, dan tidak ada verifikasi live.

## Rentang, urutan, tema

Berurutan tanpa celah/duplikat/pergeseran dari 1.324 (jilid 5 hlm. cetak Khanji 26–27,
Syamilah book/6521 /643–/644), dua halaman per unit:

| Unit | Jilid/hlm. cetak Khanji | Syamilah | Kata syarah* | Elipsis matn | Tema (title_id) |
|---|---|---|---:|---:|---|
| 1.325 | j5 28–29 | /645–/646 | 958 | 3 | Ma‘dum Bukan Sesuatu, Syarik, Sifat, dan Ilmu Allah |
| 1.326 | j5 30–31 | /647–/648 | 972 | 3 | Ma‘ani Mu‘ammar, Jauhar-‘Aradh, dan Awal Ahwal |
| 1.327 | j5 32–33 | /649–/650 | 955 | 3 | Ahwal, Qidam, Wujud, Baqa’, Zaman, Qashd, dan Niat |
| 1.328 | j5 34–35 | /651–/652 | 916 | 3 | Ahwal dan Ba‘dh-Juz’, Penciptaan Tiap Waktu, Awal Gerak-Diam |
| 1.329 | j5 36–37 | /653–/654 | 944 | 3 | Gerak-Diam, Tark, Falak, Jenis Gerak, dan Awal Tawallud |
| 1.330 | j5 38–39 | /655–/656 | 919 | 3 | Atribusi Perbuatan, Dua Benda, dan Kumun |
| 1.331 | j5 40–41 | /657–/658 | 928 | 3 | Panas Api, Perubahan, Lompatan, Manusia |
| 1.332 | j5 42–43 | /659–/660 | 947 | 3 | Manusia, Benda, Aksiden, Warna, Udara |
| 1.333 | j5 44–45 | /661–/662 | 923 | 3 | Jawhar, Kekosongan, Bentuk, Akal |
| 1.334 | j5 46–47 | /663–/664 | 918 | 2 | Akal, Hayula, Allah, Jiwa |
| 1.335 | j5 48–49 | /665–/666 | 1.025 | 3 | Bukan Mizaj, ‘Ardh, atau Udara; ‘Ajb adz-Dzanab dan Nasamah |
| 1.336 | j5 50–51 | /667–/668 | 924 | 3 | Berat Jasad, Khasiyyah, Kualitas Tak Terindra, dan Dimensi |
| 1.337 | j5 52–53 | /669–/670 | 914 | 2 | Tajzi’ Potensial, Gerak Buruk, Pengikat, dan Konversi Universal |
| 1.338 | j5 54–55 | /671–/672 | 930 | 3 | Syarf Bukan Luas, Makan, Gerak Pilihan, Mujawarah, dan Tua |
| 1.339 | j5 56–57 | /673–/674 | 1.034 | 3 | Mati Berpisah, Bukti Individu-Ilmu-Genus, Aristoteles, Awal Dalil Qur’an |
| 1.340 | j5 58–59 | /675–/676 | 1.050 | 3 | Jiwa sebagai Jism, Ruh–Nafs, dan Awal Bagian Tak Terbagi |
| 1.341 | j5 60–61 | /677–/678 | 991 | 3 | Kun Fayakun, Kuasa Membagi Tanpa Akhir, dan Gunung–Khardalah |
| 1.342 | j5 62–63 | /679–/680 | 1.043 | 3 | Keseluruhan dan Bilangan Bagian, Enam Arah, dan Panjang Dua Bagian |
| 1.343 | j5 64–65 | /681–/682 | 1.023 | 3 | Lebih Panjang, Warna, Garis, Segi Empat, dan Lingkaran |
| 1.344 | j5 66–67 | /683–/684 | 972 | 2 | Volume, Bayangan, Berat, Dua–Delapan Bagian, dan Bertahannya ‘Aradh |

\* Hitungan validator (global_meaning + penjelasan 6 frasa + 7 faedah + youth_application +
misconceptions), sesudah pagar intro/penutup ditambahkan. Rentang akhir 914–1.050 kata/unit,
di atas minimum 650; paket semula 853–987 sebelum pagar eksplisit ditambahkan.
Berikutnya seq /685, jilid 5 hlm. cetak 68.

Tema besar: ma‘dum dan ilmu Allah (325), ma‘ani Mu‘ammar dan ahwal (326–328 awal),
penciptaan tiap waktu serta gerak-diam/tawallud (328–330 awal), mudakhalah/mujawarah/kumun
(330), istihalah/thafrah/insan (331), jawhar/‘aradh/jism/nafs, akal dan hayula (332–334),
hakikat nafs, ‘ajb adz-dzanab/nasamah, dimensi dan syarf nafs (335–339), nafs sebagai jism
lalu al-juz’ alladzi la yatajazza’/atomisme dan baqa’ al-a‘radh (340–344).

## Normalisasi semua 20 unit (pola unit basis 1.324)

- Judul dinormalkan `Bab 1.NNN — …` (paket memakai kepala fasal transliterasi atau judul
  tema saja sebagai judul).
- `fasal_title_id` konstanta basis "Bab 1 — Enam Kelompok Penentang dan Bab Bukti";
  kepala fasal sebenarnya (Arab berharakat + gloss Indonesia, termasuk pergantian bab di
  tengah unit) dicatat di `source_audit.text_basis` tiap unit.
- Kunci ekstra `section_label` dihapus dari semua unit; himpunan kunci kini persis unit basis.
- Awalan pola basis pada `meta_description`: `<kepala fasal transliterasi> — <title_id>. Al-Fisal …`.
- Pagar polemik hormat eksplisit ditambahkan di intro DAN penutup syarah tiap unit:
  kritik doktrin historis Ibnu Hazm abad ke-5 H, bukan vonis/takfir/kebencian atas
  orang/komunitas masa kini, bukan izin kekerasan/diskriminasi, hak warga utuh, bukan fatwa.
  (Paket hanya memuat pagar sebagian/tidak seragam; 340–344 intro tanpa pagar, banyak
  penutup tanpa pagar lengkap.) Pagar spesifik ditambahkan untuk tema sensitif: label
  kafir/dahriyah/mujassimah (325, 333, 334), Nasrani/Asy‘ariyah/Hanafi/Syiah masa kini
  (327, 331, 332), kafarat pembunuhan keliru dan perbudakan historis (330), nasamah/
  reinkarnasi dan diagnosis jiwa (335), stigma kesehatan jiwa/disabilitas dan martabat
  orang tua/lemah/sakit (336–338, 344), pembunuh/korban dan atribusi Shabi’ah (339),
  vonis jiwa tertentu (340), serta kritik atomis atas Asy‘ariyah/Mu‘tazilah (341–343).
- Penutup `source_audit.text_basis` diselaraskan pola 1.324: kepala fasal sebenarnya,
  takhrij yang belum terverifikasi dinyatakan apa adanya, harakat editorial belum
  ditinjau ahli independen, dan matn/halaman/seq dari paket belum dicocokkan kata demi
  kata ke Syamilah/cetakan fisik Khanji dalam audit ini. Label tetap
  "Draf AI disunting Ren, belum ditinjau ahli independen"; lisensi terjemahan dan syarah
  menunggu keputusan proyek.
- Istilah takhrij "Ayat sahih" → "Sesuai mushaf" (pola unit basis) di semua unit yang
  memuatnya, tanpa mengubah penilaian hadisnya.
- Kejujuran elipsis ditegaskan di intro tiap unit: potongan berelipsis bukan matn utuh
  dua halaman; elipsis tidak dilengkapi karangan.

## Koreksi per unit (di luar normalisasi di atas)

- 1.325, 1.326, 1.335, 1.336, 1.337, 1.338, 1.340, 1.342, 1.344: faedah generik
  "label polemik …" (termasuk tiga pasang duplikat persis 325/326, 337/338, 342/344)
  diganti faedah spesifik tema unit; kini 7 faedah spesifik per unit tanpa duplikat.
- 1.330: sepuluh `quotation_audit[].type` berhuruf Arab gundul diganti transliterasi
  (mis. "ayat ihtazzat wa rabat"); jangkar Arabnya tetap persis matn.
- 1.330: `fasal_title_arabic` dilengkapi kepala sambungan awal
  الْكَلَامُ فِي التَّوَلُّدِ sebelum kepala mudakhalah/mujawarah/kumun, sesuai intro unit.
- 1.334: token gundul باسطوا di `quotation_audit` → بَاسِطُوا; kata internal "garbled"
  dihapus dari source_audit.
- 1.334 dan 1.344: intro/source_audit paket mengklaim elipsis tengah batas halaman,
  tetapi matn dan terjemahan hanya memuat elipsis awal + akhir (2). Klaim itu diluruskan
  jujur — batas halaman tidak ditandai elipsis tengah dalam paket dan letaknya tidak
  dikarang dalam audit ini — bukan ditambal elipsis karangan.
- 1.335–1.339: tanda ؟ di akhir `fasal_title_arabic` (dan kepala di source_audit)
  dinormalkan hilang, menyamai kepala yang sama pada 1.332–1.334.
- 1.336, 1.337, 1.338: `quotation_audit` paket hanya satu entri dengan rumusan Arab
  karangan tentang ketiadaan nash yang bukan substring matn. Diganti jangkar frasa matn
  persis (frasa pertama syarah) dengan catatan jujur bahwa unit tanpa kutipan ayat/hadis
  dan jangkar itu bukan nash.
- 1.337 dan 1.339: karakter rusak `�` pada kutipan tashif Syamilah di source_audit
  diganti penanda "[karakter rusak Syamilah]" (339 dibaca وَمَحْمُولٌ menurut konteks paket).

Tidak ditemukan penutup syarah terputus atau salah terjemah substansial yang dapat
dipastikan dari pemeriksaan internal paket; terjemahan tidak dicocokkan kata demi kata
ke Syamilah dalam audit ini (lihat keterbatasan).

## Hasil pemeriksaan akhir (staging baru)

- Tepat 6 frasa Arab per unit, semuanya substring persis matn; 7 faedah spesifik per unit.
- Semua jangkar `quotation_audit[].text_in_matn` kini substring persis matn (tiga yang
  meleset, 1.336–1.338, diperbaiki).
- 0 token Arab gundul di matn, frasa, quotation_audit, intro, dan syarah; token gundul
  hanya tersisa pada kutipan tashif Syamilah di `source_audit.text_basis`, sama seperti
  unit basis.
- Takhrij jujur dipertahankan dari paket dan tidak ada dhaif/diperselisihkan/belum
  terverifikasi yang disajikan sahih, antara lain: ma‘dum Mu‘tazilah bukan ada azali
  bersama Allah menurut pengakuan mereka (325); ahwal bukan pengakuan semua Asy‘ariyah,
  teori Abu Hasyim diterima sebagian dan ditolak banyak lainnya (326–328); atribusi
  Imamiyah/Jahmiyah, Dhirar, al-Baqillani, Hanafiyun, Hisyam, Galen, Mu‘ammar adalah
  laporan Ibnu Hazm/maqalat yang perlu cocok sumber pihak terkait (328, 330–335);
  lafaz hadis api Jahanam dan air dari jari Nabi perlu cocok riwayat lain walau maknanya
  muttafaq ‘alaih menurut paket, kurma/tsarid belum terverifikasi spesifik tanpa nomor/
  derajat (331, 333); hadis ‘ajb adz-dzanab/nasamah dibedakan riwayatnya, penggabungan
  keduanya tafsir Ibnu Hazm, nomor tidak dicantumkan karena belum diverifikasi edisi
  (335); tanpa kutipan nash pada 336–338 dinyatakan terbuka; atribusi Aristoteles/Shabi’ah
  redaksi persis belum terverifikasi (339); parafrase hadis dan derajat per jalur dibahas
  muhaddits tanpa nomor karangan (340); rumusan primer Abu al-Hudzail/atomis belum
  terverifikasi (341–344).
- Katalog tetap 25 judul. Al-Fisal: Muqaddimah + Bab 1.1–1.344 (jilid 5 hlm. cetak 2–67),
  belum kitab utuh, `updated_at` 2026-12-24, `upload_order` 71 (koordinasi: Barnabas akan
  70, jadi urutan terbaru dulu Al-Fisal lalu Barnabas). Metadata buku diperbarui konsisten,
  termasuk `source_reference` yang semula masih menyebut rentang lama 1.1–1.304.
  Kartu katalog hanya kategori, judul Indonesia, subjudul pengarang — judul asli, tombol
  Baca kanan bawah; tanpa kolom putih/pill status (dikunci validator).
- Tanpa regresi terdeteksi: populer 5+5, daftar semua judul 15/halaman urut terbaru dulu,
  footer Syamil Pustaka + penghitung pengunjung kecil, `admin/config.yml` base_url Worker
  aktif (bukan placeholder), reader halaman geser kanan=berikutnya dengan kontrol ringkas
  ‹ 1 dari 4 › dan zoom/landscape, hero teks kecil — semuanya tetap dijaga validator basis.
- Generator: `node tools/build.mjs` menulis 1.739 file; `node tools/validate.mjs` lulus;
  `node tools/build.mjs --check` lulus (1.739 file hasil mutakhir).
- Delta terhadap basis sebelum dokumen audit ini: 47 berkas — 20 unit JSON baru, 20 halaman
  baca baru, katalog, metadata buku Al-Fisal, `data/books.json`, `index.html`,
  `assets/app.js`, daftar isi Al-Fisal, dan halaman 1.324 (tautan berikutnya). Tidak ada
  berkas Barnabas yang berubah di bagian ini.

## Kejujuran cakupan/elipsis

Elipsis [...] terbuka di semua unit: 3 per unit (sambungan awal, batas halaman, sambungan
akhir), kecuali 1.337 tanpa elipsis awal karena hlm. 52 mulai jawaban Abu Muhammad
(dinyatakan di intro paket), serta 1.334 dan 1.344 yang hanya memuat elipsis awal + akhir
karena batas halamannya tidak ditandai dalam paket (diluruskan jujur, lihat koreksi).
Semua unit dinyatakan sebagai potongan berelipsis, bukan matn utuh dua halaman.

## Keterbatasan

Harakat editorial belum ditinjau ahli independen. Matn, halaman cetak Khanji, dan nomor
seq Syamilah diambil dari paket dan TIDAK dicocokkan kata demi kata ke Syamilah
(book/6521) atau cetakan fisik Khanji dalam audit ini — klaim paket soal pembukaan
langsung Syamilah tidak diulang sebagai cek audit ini. Tashif/nama per unit di
source_audit, atribusi tokoh laporan Ibnu Hazm/maqalat, cabang tajzi’ berulang pada
1.336, kalimat warna-penciuman 1.332, dan penomoran/derajat hadis yang dicantumkan paket
perlu cocok cetakan fisik/sumber primer sebelum dinyatakan final. Belum di-push dan belum
diverifikasi live; penggabungan dengan bagian Barnabas 161–172 dan unggahan adalah
keputusan koordinator.

# Audit Al-Fisal Bab 1.305–1.324

Basis staging `barnabas137148-fisal285304-staging` (commit 01278ee, katalog 25, Barnabas
1–148, Al-Fisal Muqaddimah + 1.1–1.304, upload_order Fisal 67/Barnabas 66) tidak disentuh.
Dua paket Rino (`Pustaka-Klasik-Terbuka-Al-Fisal-01.305-01.314.zip` dan
`...01.315-01.324.zip`) diaudit selektif: hanya 20 unit baru 1.305–1.324 yang dihasilkan
terkoreksi di `workspace/projects/fisal305324-unit-terkoreksi/fis-01-305.json` …
`fis-01-324.json`; katalog/metadata utuh paket (termasuk `entri-metadata-*.json`) tidak
diimpor. Tidak ada delta, push, atau verifikasi live dalam audit ini.

## Rentang, urutan, tema

Berurutan tanpa celah/duplikat/pergeseran dari 1.304 (jilid 4 hlm. cetak Khanji 156–157,
Syamilah book/6521 /603–/604), dua halaman per unit:

| Unit | Jilid/hlm. cetak Khanji | Syamilah | Kata syarah* | Elipsis matn | Tema (title_id) |
|---|---|---|---:|---:|---|
| 1.305 | j4 158–159 | /605–/606 | 910 | 3 | Adam atas Gambar-Nya, Perintah dan Iradah, Definisi Ilmu, dan Kalam Satu |
| 1.306 | j4 160–161 | /607–/608 | 906 | 3 | Mushaf yang Dihina, Kun Azali, Qudrah atas Mustahil, dan Sihir |
| 1.307 | j4 162–163 | /609–/610 | 893 | 3 | Nama dan Tasmiyah, Muhammad Rasulullah, Ruh, dan Syak dalam Nazar |
| 1.308 | j4 164–165 | /611–/612 | 907 | 3 | Mukjizat Tanpa Tahaddi, Pecahan, Kausalitas, Tobat, dan Iman Menurut Akhir |
| 1.309 | j4 166–167 | /613–/614 | 897 | 3 | Ridha dan Kufur, I‘jaz, Bumi Ditopang, Tartib Qur’an, dan Nikmat atas Kafir |
| 1.310 | j4 168–169 | /615–/616 | 942 | 3 | Al-Baqillani, ‘Ajz atas Al-Qur’an, dan ‘Ishmah Nabi |
| 1.311 | j4 170–171 | /617–/618 | 902 | 6 | Ijma‘, Fatwa Berulang, Sufi Ghulat, dan Penutup Jilid 4 |
| 1.312 | j5 2–3 | /619–/620 | 895 | 4 | Karamah, Tantangan, dan Perubahan Tabiat |
| 1.313 | j5 4–5 | /621–/622 | 892 | 3 | Ruqyah, Trik, Ghaylan, dan Sihir Fir‘aun |
| 1.314 | j5 6–7 | /623–/624 | 886 | 2 | Ayat Tanpa Tantangan, Indra, dan Karamah Sesudah Nabi |
| 1.315 | j5 8–9 | /625–/626 | 1.010 | 3 | Tiga Orang Gua, Qalb al-A‘yan, Doa, al-Baqillani, dan Awal Bab Jin |
| 1.316 | j5 10–11 | /627–/628 | 976 | 11 | Waswas, Kesurupan, Tanduk Setan, dan Penolakan Tabiat oleh Asy‘ariyah |
| 1.317 | j5 12–13 | /629–/630 | 968 | 13 | Adat dan Tabiat, Sifat Dzatiyah, lalu Kenabian Perempuan |
| 1.318 | j5 14–15 | /631–/632 | 980 | 3 | Mimpi, Mubasysyirat, dan Keutamaan Malaikat atas Rasul |
| 1.319 | j5 16–17 | /633–/634 | 993 | 3 | Ayat Pilihan, Sujud Malaikat, Nama-nama, dan Pelayan Surga |
| 1.320 | j5 18–19 | /635–/636 | 963 | 5 | Malaikat, Keutamaan Nabi, Fakir-Kaya, dan Awal Nama-Musamma |
| 1.321 | j5 20–21 | /637–/638 | 912 | 4 | Derivasi Sumuww-Wasm, Labid, ‘Aisyah, Ru’bah, dan Sibawaih |
| 1.322 | j5 22–23 | /639–/640 | 888 | 6 | Tasmiyah Baqillani-Ibnu Furak, Yahya-Ahmad, Sumpah, dan Nama Makhluk |
| 1.323 | j5 24–25 | /641–/642 | 960 | 3 | Qur’an Mushaf, Falak Berakal, Astronomi, dan Astrologi |
| 1.324 | j5 26–27 | /643–/644 | 972 | 3 | Penciptaan, Mu‘ammar, Ahwal, dan Ma‘dum |

\* Hitungan validator (global_meaning + penjelasan 6 frasa + 7 faedah + youth_application +
misconceptions), sesudah pagar penutup ditambahkan. Rentang akhir 886–1.010 kata/unit,
di atas minimum 650; paket semula 851–975 sebelum pagar eksplisit ditambahkan.
Berikutnya seq /645, jilid 5 hlm. cetak 28 (lanjutan ma‘dum, dicatat di source_audit 1.324).
Jilid 4 berakhir hlm. 171 pada 1.311; 1.312 dst. jilid 5 mulai hlm. 2 — metadata/katalog
buku perlu diperbarui koordinator saat impor (Muqaddimah + 1.1–1.324; j4 hlm. 2–171,
j5 hlm. 2–27), belum kitab utuh.

Tema besar: penutup Syuna‘ al-Murji’ah/Asy‘ariyah (305–311, termasuk Dzikr Syuna‘ liqaum
la tu‘raf firaquhum dan penutup jilid 4), al-latha’if/sihir/mukjizat (312–315 awal),
jin/waswas/kesurupan (315–316 awal), tabiat/adat (316–317 awal), kenabian perempuan (317),
mimpi dan makhluk paling utama (318–320 awal), fakir-kaya (320), nama-musamma (320–323
awal), qadhaya an-nujum/falak berakal (323), baqa’/fana’/ma‘ani Mu‘ammar/ahwal/ma‘dum (324).

## Normalisasi semua 20 unit (pola unit basis 1.304)

- Judul `Bab 1.NNN — …` (paket memakai kepala fasal transliterasi sebagai judul).
- `fasal_title_id` konstanta basis "Bab 1 — Enam Kelompok Penentang dan Bab Bukti";
  kepala fasal sebenarnya (Arab berharakat + gloss Indonesia, termasuk pergantian bab di
  tengah unit) dicatat di `source_audit.text_basis` tiap unit.
- Kunci ekstra `section_label` dihapus; himpunan kunci kini persis unit basis.
- Awalan pola basis pada `meta_description`: `<kepala fasal transliterasi> — <title_id>. Al-Fisal …`.
- Pagar polemik hormat eksplisit ditambahkan di intro DAN penutup syarah tiap unit:
  kritik doktrin historis Ibnu Hazm abad ke-5 H, bukan vonis/takfir/kebencian atas
  orang/komunitas masa kini, bukan izin kekerasan/diskriminasi, hak warga utuh, bukan fatwa.
  (Paket hanya memuat pagar sebagian/tidak seragam; 305–309 intro tanpa pagar eksplisit.)
- Penutup `source_audit.text_basis` diselaraskan pola 1.304: kepala fasal sebenarnya,
  takhrij yang belum terverifikasi dinyatakan apa adanya, harakat editorial belum
  ditinjau ahli independen. Label tetap "Draf AI disunting Ren, belum ditinjau ahli independen".

## Koreksi per unit (di luar normalisasi di atas)

- 1.305: meta `mrid` → `murid`.
- 1.311: `Dzkr` → `Dzikr`; `fasal_title_arabic` dilengkapi kepala kedua
  ذِكْرُ شُنَعٍ لِقَوْمٍ لَا تُعْرَفُ فِرَقُهُمْ; kejujuran elipsis syair ditambahkan (lihat bawah).
- 1.312, 1.320, 1.321, 1.322: kejujuran elipsis syair ditambahkan di intro + source_audit.
- 1.315: token Arab gundul campuran `terخذول` di intro → `makhdzul`; faedah generik duplikat
  "Label polemik bukan vonis masa kini." (sama persis dengan 1.305) diganti faedah spesifik
  "Waswas jin bukan diagnosis sakit jiwa."; catatan internal penugasan soal dugaan j4
  dihapus dari intro dan dirumuskan ulang jujur di source_audit (penomoran mengikuti
  kepala halaman Syamilah j5).
- 1.316–1.319: catatan internal "koreksi jilid-halaman dari tugas" dihapus dari intro,
  dirumuskan ulang di source_audit; elipsis syair `...` dinormalkan menjadi `[...]`
  di matn + terjemahan (316: 8 titik, 317: 10 titik) dan kejujuran elipsis banyak
  ditegaskan di intro + source_audit.
- 1.317 & 1.319: token gundul كهيعص → كَهيعَصَ (nama surah Maryam, huruf fawatih, harakat
  editorial), dicatat di source_audit.
- 1.318: `fasal_title_arabic` dilengkapi الْكَلَامُ فِي الرُّؤْيَا sebelum
  الْكَلَامُ فِي أَيِّ الْخَلْقِ أَفْضَلُ (paket hanya kepala kedua).
- 1.320: elipsis ganda `[...]. [...]` di matn + terjemahan disatukan menjadi `[...]`;
  catatan internal koreksi seq/jilid di intro dihapus, dirumuskan ulang di source_audit.
- 1.321, 1.322, 1.323, 1.324: elipsis ganda `[...] [...]` (batas halaman) di matn +
  terjemahan disatukan menjadi `[...]`; elipsis syair `...` (321: 1, 322: 2) dinormalkan
  menjadi `[...]`.
- 1.320–1.324: istilah takhrij "Ayat sahih" → "Sesuai mushaf" (pola unit basis),
  tanpa mengubah penilaian hadisnya.
- 1.324: jangkar `quotation_audit[4]` diselaraskan harakatnya persis matn
  (الْمَعْدُومُ → الْمَعْدُومَ جِسْمٌ فِي حَالِ عَدَمِهِ; semula bukan substring matn);
  `fasal_title_arabic` dilengkapi kepala penuh baqa’/fana’/ma‘ani Mu‘ammar/ahwal/ma‘dum/
  ajza’/tajaddud khalq (paket terpotong), termasuk kepala dalam unit
  الْكَلَامُ فِي الْمَعْدُومِ أَهُوَ شَيْءٌ أَمْ لَا.

Tidak ditemukan penutup syarah terputus, faedah generik lain, atau salah terjemah
substansial yang dapat dipastikan dari pemeriksaan internal paket; terjemahan tidak
dicocokkan kata demi kata ke Syamilah dalam audit ini (lihat keterbatasan).

## Hasil pemeriksaan akhir (unit terkoreksi)

- Tepat 6 frasa Arab per unit, semuanya substring persis matn; 7 faedah spesifik per unit
  (satu duplikat generik diperbaiki, lihat 1.315).
- Semua jangkar `quotation_audit[].text_in_matn` kini substring persis matn (satu-satunya
  yang meleset, 1.324, diperbaiki).
- 0 token Arab gundul di matn, frasa, quotation_audit, intro, dan syarah; token gundul
  hanya tersisa pada kutipan tashif Syamilah di `source_audit.text_basis`, sama seperti
  unit basis.
- Takhrij jujur dipertahankan dari paket dan tidak ada dhaif yang disajikan sahih, antara
  lain: lafaz ‘ala shurat ar-Rahman diperselisihkan (305); laporan menginjak mushaf dan
  laknat Qul huwallah belum terverifikasi satu pihak (306); pembunuhan Ibnu Furak belum
  terverifikasi sebab-pelaku (307); rincian mukjizat serigala/lengan perlu takhrij
  tersendiri (308, 314); bumi ditopang jasad belum terverifikasi (309); atribusi
  al-Baqillani/Ibnu Furak/as-Simnani dan ‘ishmah ekstrem belum terverifikasi (310, 315,
  318, 321, 322); syair Ibn al-Muallim dan laporan Sufi ghulat belum terverifikasi/
  kelompok pinggiran (311); radd asy-syams diperselisihkan, banyak muhaddis melemahkan
  (312); atsar ghaylan jangan disebut sahih tanpa takhrij lengkap (313); nama Umar ibn
  Hamhamah belum terverifikasi (314); penyebutan Khalid bersama Usamah belum terverifikasi
  (315); ufuk Madinah ijtihad Ibnu Hazm, bukan jumhur (316); kenabian Maryam/Sarah/Asiyah
  diperselisihkan, jumhur tidak menetapkannya (317); atribusi Shalih/al-Baqillani/Abu
  Hasyim belum terverifikasi (318); lompatan teks Syamilah kisah Yusuf dicatat terbuka,
  tidak dilengkapi karangan (319); ashdaq/akdzab asma diperselisihkan (322); lompatan
  bukti thali‘ pertama–kelima dicatat (323); ma‘dum Mu‘tazilah bukan ada azali bersama
  Allah menurut pengakuan mereka (324).

## Kejujuran cakupan/elipsis

Elipsis [...] terbuka di semua unit (2–13 per unit). Unit berelipsis banyak/syair —
1.311 (6, matn 745 kata, halaman penutup jilid 4 pendek), 1.316 (11), 1.317 (13),
1.322 (6), serta potongan syair 1.312/1.320/1.321 — kini dinyatakan tegas di intro dan
source_audit sebagai potongan syair berelipsis terbuka, bukan matn utuh (dua halaman);
elipsis tidak dilengkapi karangan. Unit lain 2–3 elipsis sambungan awal/batas
halaman/sambungan akhir sesuai pola dua halaman per unit; 1.312 dibuka judul bab tanpa
elipsis awal, 1.311 dan 1.314 tamat tanpa elipsis akhir (penutup jilid/bab). Lompatan
teks Syamilah 1.319 (akhir hlm. 16 ke awal hlm. 17) dan 1.323 (bukti thali‘) tetap
ditandai elipsis dan dicatat, tidak ditambal.

## Keterbatasan

Harakat editorial belum ditinjau ahli independen. Matn, halaman cetak Khanji, dan nomor
seq Syamilah diambil dari paket dan TIDAK dicocokkan kata demi kata ke Syamilah
(book/6521) atau cetakan fisik Khanji dalam audit ini — klaim paket "dibuka langsung
tanpa 429" tidak diulang sebagai cek audit ini. Tashif/nama per unit di source_audit,
atribusi al-Baqillani/Ibnu Furak/as-Simnani, laporan ghulat/Sufi satu pihak, dan
penomoran hadis yang dicantumkan paket perlu cocok cetakan fisik/sumber primer sebelum
dinyatakan final. Generator/validator/build staging tidak dijalankan (staging basis
tidak disentuh atas instruksi); pemeriksaan di atas adalah validasi internal setara
validator atas 20 file terkoreksi. Belum diimpor ke staging, belum di-push, belum
diverifikasi live.

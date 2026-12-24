# Audit Contoh Pola Al-Fisal Ibnu Hazm — Pustaka Klasik Terbuka

Tanggal audit: 2026-12-24. Paket: `workspace/user/files/Pustaka-Klasik-Terbuka-Al-Fisal-Contoh-Pola.zip` (9 file), diekstrak ke `workspace/projects/fisal-contoh-audit/`. Basis pola: `workspace/projects/barnabas2124-hidayat-staging` (katalog 24 judul, Barnabas, Hidayat al-Hayara, reader geser ringkas) — **tidak diubah**. Unit terkoreksi: `workspace/projects/fisal-contoh-unit-terkoreksi/` (metadata buku + 5 unit). **Tidak ada push/live.**

## Vonis

**COCOK BERSYARAT — pola layak dilanjutkan sesudah koreksi di unit terkoreksi dipakai.** Paket asal tidak lolos apa adanya, terutama karena dua celah kalimat antarpotongan yang tidak dinyatakan, metadata `unit_numbering: "section"` yang membuat empat unit Bab 1 tidak terbedakan di daftar isi, dan daftar `fasals` Bab 2–5 rekaan editorial yang menyamar sebagai struktur kitab. Sesudah koreksi, kelima unit memenuhi pola matn staging dan lulus simulasi generator+validator (lihat §8). Keputusan cakupan (a) utuh bertahap / (b) Yahudi–Nasrani–Taurat–Injil saja / (c) tematik tetap milik Rino; audit ini tidak memilihkan.

## 1. Edisi dan hak tahqiq

- Kartu Maktabah Syamilah book/6521 terverifikasi: *Al-Fisal fi al-Milal wa al-Ahwa' wa an-Nihal*, Abu Muhammad Ali bin Ahmad bin Said bin Hazm al-Andalusi azh-Zhahiri (wafat 456 H), penerbit Maktabah al-Khanji, Kairo, 5 jilid, penomoran sesuai cetakan. Kartu tidak mencantumkan tahun; cetakan Kairo lama kitab ini bermula 1317–1321 H/1899–1903 M, tetapi tahun itu **tidak** diklaim untuk salinan Syamilah karena kartu tidak menyebutnya — metadata terkoreksi menyatakannya apa adanya.
- Matn Ibnu Hazm domain publik. Yang tidak boleh disalin dan memang tidak disalin dalam paket: bahan pengantar/ta'rif Syamilah sebelum hlm. cetak 9 (termasuk kutipan dari situs al-Warraq), hawamish edisi lama, serta tahqiq, studi, dan catatan kaki edisi modern (mis. tahqiq Muhammad Ibrahim Nashr dan Abdurrahman Umairah). Harakat adalah pelengkapan editorial proyek, dinyatakan jujur, belum ditinjau ahli independen.
- Koreksi metadata: `rights_audit`/`rights_status` diperluas menyebut pengantar, hawamish, tahqiq, dan catatan modern; varian kata tunggal dari konteks dicatat per unit, bukan aparat yang disalin.
- Klaim paket asal bahwa edisi pembanding tertentu (Dar al-Kutub al-'Ilmiyyah dsb.) membaca varian tertentu **tidak diverifikasi ulang** dalam audit ini; di unit terkoreksi klaim itu dilunakkan menjadi bacaan yang dituntut konteks/idiom, dengan catatan jujur. Ini batas audit, bukan bukti klaim paket salah.

## 2. Matn Arab dan harakat

- Teks Syamilah /1–/5 (jilid 1 hlm. cetak 9–13) berhasil dibuka dan dibandingkan kata demi kata; **tidak ada batas laju Syamilah** yang ditemui pada audit ini. Cetakan fisik Khanji tidak dibuka, jadi varian tetap perlu cocok cetakan fisik.
- Harakat menempel pada semua token Arab kelima unit (0 token gundul); rasio tanda harakat terhadap huruf 0,84–0,87. Kebenaran harakat kata demi kata belum ditinjau ahli independen — label kualitas menyatakannya.
- **Celah antarpotongan (temuan utama):** (i) kalimat peralihan قَالَ أَبُو مُحَمَّدٍ فَهَذِهِ إِدْرَاكَاتُ الْحَوَاسِّ لِمَحْسُوسَاتِهَا hilang di antara unit 1.2 dan 1.3; (ii) frasa مِنْ جَمِيعِ النَّاسِ فِي مَبْدَأِ نَشْأَتِهِمْ hilang di akhir unit 1.3. Elipsis [...] asal menutupi lompatan itu seolah kelanjutan dibaca di unit berikutnya, padahal tidak. Keduanya **dipulihkan** di unit terkoreksi beserta terjemahannya; unit 1.3 kini utuh tanpa elipsis.
- Varian yang dicatat terbuka (sebagian baru ditambahkan audit): تحلة القسم (Syamilah نحلة), أحذف/حذف, لِدِينِ + الْقَائِلُونَ + أَنَّهُمْ (penormalan dari teks digital المخالفة الدين / القائلين / إلا أنها), أَحْكَمْنَاهُ (Syamilah أحكماه), وَيَمُدُّهَا dan أَخَذَتْ يُعَاوِدُهَا dipertahankan apa adanya, بِخَبَرٍ (Syamilah بخير), إِذْ يَعْلَمُ (Syamilah إذا يعلم), serta فَيَحْلِقُ dan لَا يُعَارِضُ dipertahankan dalam matn dengan makna konteks dinyatakan dalam kurung/audit. Tidak ada penormalan diam-diam yang tersisa tanpa catatan.
- Elipsis sesudah koreksi hanya dua dan keduanya dinyatakan terbuka: akhir unit 1.2 [...] yang kalimat peralihannya membuka unit 1.3, dan akhir unit 1.4 [...] sebagai potongan terbuka contoh pola yang kelanjutannya **belum tersedia** (intro asal yang menjanjikan "dibaca pada unit berikutnya" diluruskan). Unit Muqaddimah, 1.1, dan 1.3 utuh tanpa elipsis.

## 3. Terjemahan

Terjemahan lengkap terhadap matn yang ditampilkan, termasuk kalimat/frasa yang dipulihkan. Koreksi terjemahan: "segala puji yang banyak bagi Allah" (bukan "bagi Allah yang banyak"); burhan "yang dihasilkan dari premis" (bukan "menghasilkan kesimpulan"); رُؤُوسُ الْفِرَقِ menjadi "pokok-pokok kelompok" (bukan "rukun"); para peniada hakikat (bukan "peniadakan"); لَمْ يَزَلْ menjadi "kekal sejak azali/kekal" (bukan "senantiasa ada" yang berorientasi masa depan); لَا يُؤْمَنُ أَنْ يَقُولَ menjadi "tidak mustahil akan dikatakan"; يُغْلِبُ أَعْضَاءَهُ menjadi "menguasai anggota-anggotanya" (bukan "menggerakkan"); مَا كُنْتُ أَفْعَلُهُ menjadi "aku tidak melakukannya" (bukan "tidak sedang"); dan premis gaib unit 1.4 dinyatakan dengan kurung varian Syamilah. Bahasa keras Ibnu Hazm (zalim, gila, bodoh) diterjemahkan apa adanya dan dipagari syarah, tidak disamarkan.

## 4. Syarah

Sesudah koreksi (hitungan validator staging: makna global + penjelasan frasa + faedah + penerapan muda + kesalahpahaman):

| Unit | Kata syarah | Frasa persis matn | Faedah | Rujukan |
|---|---|---|---|---|
| FIS-00 Muqaddimah | 914 | 6/6 | 7 | 4 |
| FIS-01.01 Enam Kelompok | 923 | 6/6 | 7 | 4 |
| FIS-01.02 Hakikat Bukti | 891 | 6/6 | 7 | 5 |
| FIS-01.03 Badihiyyat Anak | 907 | 6/6 | 7 | 4 |
| FIS-01.04 Premis dan Tawatur | 942 | 6/6 | 7 | 4 |

Semua ≥650 kata, tepat 6 frasa yang persis terdapat dalam matn, tepat 7 faedah, rujukan bernama (al-Asy'ari, asy-Syahrastani, Adang, Stroumsa, Berzon, Descartes, Locke, Piaget, Meltzoff–Moore, Hume, Spelke, al-Ghazali, Ibnu Hazm *al-Ihkam*, Ibnu ash-Shalah, as-Suyuthi, Brown, Pirkei Avot, Eusebius, Metzger). Koreksi substansi syarah:

- **Lima prinsip kekal ar-Razi diluruskan:** Allah, jiwa, materi pertama (hayula), ruang mutlak, waktu mutlak; potongan matn hanya menyebut jiwa, ruang, dan waktu bersama Sang Pengatur. Paket asal menyebut tiga hal itu lalu melompat ke "lima yang kekal" tanpa materi pertama.
- Asy-Syahrastani ditegaskan hidup **sesudah** Ibnu Hazm, bukan termasuk penulis pendahulu yang dikritik Muqaddimah.
- Pokok keenam ditegaskan juga mencakup kelompok lain; Yahudi dan Nasrani arus utama dihadirkan sebagai contoh ber-atribusi hormat, bukan isi tunggal pokok itu.
- Rujukan Meltzoff–Moore diberi jangkar (imitasi bayi baru lahir, *Science* 1977); ejaan judul *at-Taqrib* diluruskan; tanda baca ",." dibersihkan.
- Klaim *al-Ihkam* tentang syarat berita dua pembawa terpisah (tanpa hasrat, takut, atau hawa) terverifikasi pada teks *al-Ihkam*; definisi mutawatir jumhur yang lebih ketat dan batas probabilitas sejarawan sudah dinyatakan berimbang. Kata "tawatur" pada judul unit 1.4 adalah label editorial dan dinyatakan belum muncul dalam potongan matn.

## 5. Takhrij dan audit kutipan

Tidak ada hadis bersanad dalam kelima unit, dan paket menyatakannya jujur per unit — tidak ada takhrij yang dikarang. Frasa حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ dicatat sejalan QS Ali 'Imran 173 tetapi berfungsi sebagai doa penutup penulis tanpa atribusi kutipan. Atribusi sofis dicatat sebagai label mutakallim, pendapat ar-Razi sebagai nisbat bukan kutipan langsung, perdebatan tiga tokoh Andalusia sebagai laporan penulis yang belum diverifikasi silang, teori jiwa sebagai pendapat anonim yang ditunda penulis, dan ucapan anak sebagai ilustrasi pengamatan bukan riwayat. Dua entri audit kutipan unit 1.3 yang teksnya bukan kutipan berurutan persis dalam matn (rangkaian ucapan anak; gabungan مَا كُنْتُ أَفْعَلُهُ وَإِلَّا لِفَاعِلٍ) diganti entri yang teksnya persis ada di matn; kini semua `text_in_matn` persis terdapat dalam matn.

## 6. Pagar polemik

Sudah kuat di paket asal (argumen Ibnu Hazm apa adanya, tanggapan pihak dikritik ber-atribusi hormat, penilaian ilmu modern, batas kritik doktrin) dan dilengkapi audit agar **setiap unit** secara eksplisit memuat pagar lengkap: kritik doktrin historis Ibnu Hazm abad ke-5 H, bukan vonis, takfir, atau kebencian atas komunitas/orang masa kini, bukan izin kekerasan atau diskriminasi, bukan fatwa, hak warga utuh. Unit 1.3 yang semula tanpa pagar sama sekali kini memuatnya; unit 00, 1.1, 1.2, 1.4 dilengkapi kata takfir/kebencian/hak warga yang semula belum lengkap. Bahasa "gila/bodoh" Ibnu Hazm dipagari agar tidak menjadi stigma gangguan jiwa/disabilitas. Tidak ditemukan vonis atau kebencian terhadap komunitas masa kini dalam syarah; Yahudi, Nasrani, Zoroaster, Manikeisme, Barahimah, dan sofis dihadirkan dengan atribusi yang hormat dan koreksi penyederhanaan heresiografi.

## 7. Metadata dan struktur

- `unit_numbering: "section"` → `"unit"`, sehingga daftar isi menampilkan Bab 1.1–1.4 yang terbedakan (dengan "section" keempatnya tampil sama-sama "Bab 1"). Judul unit diseragamkan Bab 1.1–1.4; campuran istilah Bab/Fasal dan `fasal_title_id` yang berbeda-beda antarunit Bab 1 diseragamkan.
- `fasals` Bab 2–5 rekaan (judul Arab editorial tanpa penanda, seolah struktur kitab) **dihapus**; tersisa Muqaddimah dan Bab 1 yang benar-benar dapat dibaca, dan status menyatakan contoh pola belum kitab utuh serta cakupan kelanjutan menunggu keputusan. Berkas `entri-metadata-contoh-pola.json` paket asal memuat daftar yang sama dan **jangan diimpor apa adanya**; metadata buku terkoreksi menggantikannya.
- `author_death` "384–456 H" → "456 H/1064 M (384–456 H)"; judul Indonesia "Pemutus Perkara" → "Pemisah Perkara Agama dan Firqah"; deskripsi dilengkapi pagar takfir/kebencian dan status contoh pola, rujukan "docs audit" yang tidak tampil bagi pembaca dihapus; field `book` unit diseragamkan "Al-Fisal".
- Label kualitas persis "Draf AI disunting Ren, belum ditinjau ahli independen." pada metadata buku dan kelima unit; lisensi terjemahan/syarah tetap menunggu keputusan proyek, tidak dikarang.

## 8. Validasi

Simulasi di salinan /tmp dari staging (staging asli tidak disentuh, tidak ada berkas Fisal di dalamnya): unit terkoreksi + satu entri katalog simulasi dimasukkan, `node tools/build.mjs` menulis 1.267 berkas dan `node tools/validate.mjs` **lulus**; halaman daftar isi menampilkan Bab 1.1–1.4 dan halaman unit 1.3 memuat kalimat peralihan yang dipulihkan. Entri katalog simulasi tidak ikut diserahkan — katalog tetap digenerate dari basis yang berlaku saat unggahan diputuskan.

## 9. Keterbatasan dan yang belum terverifikasi

- Syamilah /1–/5 terbuka tanpa batas laju pada audit ini; cetakan fisik Khanji dan edisi pembanding modern tidak dibuka, sehingga varian bacaan, tahun persis edisi Khanji pada kartu Syamilah, dan klaim paket asal tentang bacaan edisi lain belum terverifikasi — semuanya dinyatakan terbuka di unit terkoreksi, bukan diputuskan sepihak.
- Harakat editorial belum ditinjau ahli independen; rujukan syarah sebagian tanpa halaman cetak persis (mengikuti pola staging), dan tanggapan pihak dikritik pada unit awal masih umum karena matn awal belum menyentuh Taurat/Injil — pada bagian Taurat nanti tanggapan wajib dari sumber Yahudi (mis. Saadia, Maimonides, tradisi rabinik) dan Nasrani arus utama seperti direncanakan dokumen paket.
- Angka halaman awal bagian Yahudi/Taurat dan peta skala ±400–600 unit dalam `docs/AL-FISAL-CONTOH-POLA.md` adalah perkiraan paket asal yang belum diverifikasi audit ini; jangan dipakai sebagai janji jadwal sebelum dicek pada edisi acuan.
- Berkas `BACA-DULU-IMPOR.md` paket asal mengarahkan unggahan; audit ini mengikuti tugas: hanya audit dan unit terkoreksi, tanpa mengubah staging dan tanpa push/live.

## Berkas hasil

- Ekstraksi paket: `workspace/projects/fisal-contoh-audit/` (9 file asal, tidak diubah).
- Unit terkoreksi: `workspace/projects/fisal-contoh-unit-terkoreksi/content/khazanah-islam/books/al-fisal-ibnu-hazm.json` dan `.../matn/al-fisal-ibnu-hazm/fis-00.json`, `fis-01-01.json`, `fis-01-02.json`, `fis-01-03.json`, `fis-01-04.json`.
- Laporan ini: `workspace/projects/fisal-contoh-audit.md`.

# Audit Contoh Pola Qashash al-Anbiya — Vonis: COCOK BERSYARAT

Audit 2026-12-24 atas `Pustaka-Klasik-Terbuka-Qashash-al-Anbiya-Contoh-Pola.zip` (9 file).
Staging utama tidak diubah, tidak ada push/verifikasi live.
- Asli: `original/`
- Hasil koreksi siap impor selektif (bila syarat di bawah diterima Rino): `corrected/`
  (5 unit + metadata buku + entri fasals terkoreksi + `entri-katalog-usulan.json` yang belum ada di paket asli)

## Syarat utama (keputusan Rino, belum bisa dikoreksi sepihak)

Matnnya **potongan pilihan berelipsis**, bukan teks utuh: unit 1–3 menyaring bab
penciptaan Adam cetak j1 hlm. 1–29, lalu **melompati seluruh bab perdebatan
Adam–Musa (hlm. 30–38) dan bab hadis-hadis penciptaan Adam (hlm. 39–54)**,
unit 4 menyaring hlm. 55–66, unit 5 hlm. 67–70+. Semua kitab matn Khazanah di
staging saat ini berelipsis nol (teks utuh per unit). Jadi pola ini hanya cocok
bila Rino menerima label terbuka "potongan pilihan, belum lengkap" (sudah
diterapkan di salinan koreksi), atau paket berikutnya mengisi bab yang
dilompati dan melengkapi matn per unit. Tanpa salah satu itu: jangan impor
sebagai "Babak 1 dapat dibaca" seolah lengkap. Elipsis juga tidak boleh
menyembunyikan penilaian kritis Ibnu Katsir sendiri (lihat unit 4).

## Yang terverifikasi baik

- Pengarang/edisi benar: Abu al-Fida Imaduddin Ismail bin Umar bin Katsir
  (701–774 H); *Qashash al-Anbiya* adalah bagian yang **disarikan (mustalla)
  pentahqiq dari al-Bidayah wa an-Nihayah**, bukan kitab terpisah susunan
  Ibnu Katsir dengan judul ini. Tahqiq Musthafa Abd al-Wahid, Mathba'ah Dar
  at-Ta'lif Kairo, cetakan pertama 1388 H/1968 M, Syamilah book/932
  (penomoran sesuai cetak) — cocok kartu Syamilah yang dibuka dalam audit.
  Catatan kaki/pengantar pentahqiq tidak disalin; tahun wafat pentahqiq tidak
  terverifikasi, jadi hak tahqiq diperlakukan mungkin masih berlaku.
  OpenITI: tidak ditemukan edisi Qashash terpisah dalam pencarian audit ini;
  jangan klaim pembanding OpenITI.
- Harakat nyaris penuh (cek program: hanya label surah yang polos, sudah
  diharakati di salinan koreksi), frasa syarah 6/6 persis dalam matn tiap unit.
- Syarah (hitungan validator staging): 867/833/841/810/814 kata asli,
  900/870/841/839/855 sesudah koreksi; 7 faedah, penerapan pelajar muda,
  5 kesalahpahaman, 3–4 rujukan per unit. Di atas minimum 650.
- Label israiliyyat/takhrij jujur dan itu kekuatan paket ini: nama Qabil/Habil
  dan sebab perselisihan = riwayat as-Suddi bercampur Israiliyat, bukan nash;
  jenis pohon & tempat turun tidak dipastikan; hadis Adam memohon dengan hak
  Muhammad dhaif (Abdurrahman bin Zaid) tidak dijadikan pegangan; hadis putra
  Adam pertama sahih Bukhari 3335/Muslim 1677; 50 shuhuf Syits jalur Ibrahim
  bin Hisyam dinilai kadzdzab oleh Abu Hatim/Abu Zur'ah, dhaif jiddan
  (al-Albani), sebagian menguatkan sebagian isi — unit menyimpulkan
  diperselisihkan, tidak pasti; umur 1000/960 bergantung hadis Dawud
  at-Tirmidzi 3368 hasan gharib yang diperselisihkan (an-Nasa'i: munkar pada
  satu jalur), 930 = Taurat/Israiliyat; atsar Ubay mawquf, isnad sahih sampai
  Ubay menurut Ibnu Katsir, bukan marfu'. Pagar: Hawa bukan sumber dosa
  tunggal, Iblis bukan dalih, pembunuhan bukan pembenaran kekerasan,
  evolusi/sains tidak divonis, bukan fatwa.
- Label kualitas "Draf AI disunting Ren, belum ditinjau ahli independen" dan
  lisensi menunggu keputusan: benar, tidak dikarang.

## Koreksi wajib yang sudah diterapkan di `corrected/`

1. Metadata: `author_death` "701–774 H" (itu rentang hidup) → wafat 774 H/1373 M
   + nama lengkap; deskripsi/status menyatakan potongan pilihan + dua bab
   Adam yang belum dimuat; hak tahqiq dipertegas.
2. Peta 12 babak mengikuti urutan edisi: Luth & Syu'aib masuk rangkaian Ibrahim
   (di edisi keduanya sebelum bab dzurriyah, hlm. 291), babak baru "Umat yang
   dibinasakan, Ayyub, dan Yunus" (asli melewatkan Yunus hlm. 396 dan bab
   man uhliku bi-ammah hlm. 375), Daniel masuk babak Bani Israil. Penempatan
   persis Ayyub dalam edisi ini belum terverifikasi — cek sebelum produksi
   babak itu. Entri katalog usulan dibuat (paket asli hanya memberi fasals;
   `upload_order`/`updated_at` diisi saat impor, read_label "Baca").
3. Unit 1: judul bab yang hilang di terjemahan ditambah; "potongan inti yang
   utuh" → potongan pilihan; tinggi 60 hasta diberi takhrij Bukhari 3326/
   Muslim 2841 + catatan hadisnya di bab yang belum dimuat, bukan matn unit.
4. Unit 2: "Semua malaikat taat" dilunakkan (perselisihan seluruh/sebagian
   ditambah ke makna global, sesuai audit kutipannya sendiri); الطيش
   "kegelisahan" → "kecerobohan"; judul frasa "kalimat kesombongan pertama"
   (klaim mutlak tak terverifikasi) → "kalimat kesombongan Iblis".
5. Unit 3: intro "Unit penutup babak Adam" salah (masih ada unit 4–5) →
   unit ketiga; rujukan an-Nawawi hadis Jumat (tidak ada di matn) diganti
   pembanding al-Bidayah; harakat label [طٰه:].
6. Unit 4: intro "membuka babak Adam" salah → unit keempat + catatan dua bab
   yang dilompati; judul "Kisah 4" → "Unit 4" konsisten; harakat label surah;
   "Habil lebih kuat" dilabeli atsar Abdullah bin Amr hlm. 56 di luar potongan
   matn; audit kutipan ditambah daftar bagian bab yang dilompati termasuk
   penilaian Ibnu Katsir: hadis "pembunuh tidak menyisakan dosa" la asla lahu,
   gua darah Qasiyun dari Ahli Kitab, mimpi Ahmad bin Katsir tanpa hukum
   syar'i, syair nisbat Adam (Syamilah 932/73–76, hlm. 56–59 dibuka audit;
   hlm. 60–66 belum dibuka seluruhnya).
7. Unit 5: judul "Kisah 5" → "Unit 5"; makna nama Syits diberi label riwayat
   tanpa sanad/Israiliyat di frasa syarah (sebelumnya dinyatakan polos);
   kenabian Syits ditegaskan tidak pasti; "Dipelisihkan" → "Diperselisihkan".
8. Semua unit: awalan "Terjemahan baru:" dibuang (bukan isi matn); status
   "Dapat dibaca (potongan pilihan, belum lengkap)"; sisa kata "ara" di
   docs/BACA-DULU diganti Rino.

## Belum bisa / terbuka

- Keputusan pola potongan vs matn utuh (di atas) dan pengisian hlm. 30–54.
- Harakat kata demi kata belum ditinjau ahli; bacaan rusak Syamilah yang
  dibetulkan paket (الذوات, saudari Qabil, تنتهي, عتي بن ضمرة) masuk akal dan
  saudari Qabil terkonfirmasi pembanding Tafsir Ibnu Katsir, tetapi belum
  dikolasi ke cetakan fisik/manuskrip.
- Kelanjutan unit 4–5 sebagian dari cermin edisi sama (arud.app/daraliqra.com),
  bukan halaman Syamilah langsung seluruhnya; hlm. 60–66 dan akhir bab wafat
  belum dibuka dalam audit ini.
- Rujukan syarah klasik tanpa halaman cetak persis (dinyatakan terbuka).
- Estimasi 110–150 unit/ritme 10 per paket: masuk akal hanya untuk pola
  potongan; matn utuh 888 halaman akan jauh lebih banyak unit.

# Audit Al-Hikam Hikmah 76–115 (empat paket selektif)

Hasil audit Ren atas `Pustaka-Klasik-Terbuka-Al-Hikam-Hikmah-76-85.zip`,
`-86-95.zip`, `-96-105.zip`, dan `-106-115.zip`, dibandingkan staging
gabungan `frankenstein58-hikam3675-staging` (basis `baf2073`: Frankenstein
Surat 1–4 dan Bab 1–8, Al-Hikam Hikmah 1–75). Hanya unit baru yang diimpor
secara selektif — tiap paket memang hanya berisi 10 unit baru + entri
metadata rentangnya + docs + catatan impor, tanpa katalog/metadata utuh/
unit lama/HTML. Metadata buku hanya ditambah entri HIK-76 … HIK-115 dan
status Hikmah 1–115 diterapkan ke basis; Frankenstein tidak diubah.
Staging hasil audit: `workspace/projects/hikam76115-staging`. Belum
diunggah dan belum hidup; tidak ada delta akhir/push dalam audit ini.

## Penomoran: tidak ada pergeseran, duplikat, atau celah

Berbeda dari paket 26–35 (geser +2) dan 36–45 (geser +3), keempat paket
ini **nomornya benar semua**. Urutan matn tiap unit dicocokkan satu per satu
ke transkripsi terbuka OpenITI edisi Dar al-Iman Damaskus cetakan pertama
1406 H/1986 M editor Muhammad Abd ar-Rahim (Hikmah 76–95 sesudah penanda
`PageV01P283`, Hikmah 95–115 sesudah `PageV01P284`) dan menyambung persis:
Hikmah 75 basis (خير ما تطلبه منه…) → 76 (الحزن على فقدان الطاعة…) →
… → 115 (إنما استوحش العباد والزهاد…), berhenti sebelum Hikmah 116
(أمرك في هذه الدار بالنظر في مكوناته…). Pemeriksaan ternormalisasi
(tanpa harakat) terhadap Hikmah 1–75 dan antarunit 76–115: tidak ada
duplikat dan tidak ada celah. Entri metadata keempat paket cocok persis
dengan unitnya (id, nomor, judul Arab = matn, judul editorial).

Catatan pembagian: Hikmah 113 (ورود الإمداد… وشروق الأنوار…) adalah satu
unit dalam penomoran lazim 264 dan acuan OpenITI/asy-Syarnubi; daftar isi
Iqazh al-Himam memisahkan judulnya (hlm. 266 dan 267) tanpa menggeser
nomor berikutnya — dicatat terbuka di unitnya, bukan dihitung dua hikmah.

## Koreksi audit (unit yang diubah dari paket asal)

1. **Hikmah 115 — atribusi varian terbalik, diluruskan.** Paket menyatakan
   OpenITI dan asy-Syarnubi membaca اسْتَوْحَشَ (madhi) dan Iqazh membaca
   يَسْتَوْحِشُ (mudhari'). Sebenarnya transkripsi OpenITI membaca
   «إنما يستوحش العباد والزهاد… فلو شهدوه في كل شيء لم يستوحشوا من شيء»,
   sejalan dengan Iqazh; bentuk madhi اسْتَوْحَشَ yang dipakai matn utama
   adalah bacaan lazim asy-Syarnubi. `source_audit` unit diluruskan dan
   perbedaan dicatat terbuka, tidak digabung diam-diam.
2. **Hikmah 77** — kata ganti pada «فِي شُهُودِهِ» dilengkapi dari
   pembanding (OpenITI «في شهود» tanpa kata ganti); sebelumnya hanya
   «فِي وُجُودِهِ» yang dicatat. Kini keduanya dinyatakan di unit.
3. **Hikmah 99** — waw pada «وَوُرُودُ الْأَسْبَابِ» dari pembanding
   (OpenITI «ورود الأسباب» tanpa waw) kini dinyatakan; kerusakan
   «فاقنك» dan «مذكورات لك ثم خفى» di OpenITI sudah dicatat paket dengan
   benar dan dipertahankan.
4. **Hikmah 104** — bait susulan sesudah matn di OpenITI
   («ولذلك قيل: إن شمس النهار تغرب بالليل، وشمس القلوب ليست تغيب») kini
   dikutip persis di `source_audit` sebagai susulan transmisi yang tidak
   digabung ke matn utama mengikuti Iqazh al-Himam/asy-Syarnubi;
   «أقلت» OpenITI → أَفَلَتْ dari pembanding sudah benar.
5. **Hikmah 112 — transliterasi dilengkapi.** Transliterasi paket
   menghilangkan dua klausa matn («وَأَوْلَى مَا يُعْتَنَى بِهِ مَا لَا
   يُخْلِفُ وُجُودَهُ» dan pertanyaan penutup «وَأَيْنَ مَا هُوَ طَالِبُهُ
   مِنْكَ مِمَّا هُوَ مَطْلَبُكَ مِنْهُ؟»); keduanya ditambahkan berglos.
   Terjemahan klausa itu diluruskan menjadi "yang keberadaannya tidak bisa
   disusul kemudian bila terlewat" (sebelumnya "tidak dapat digantikan
   keberadaannya").
6. **Hikmah 107** transliterasi `talbisa` → `taltabisa` (تَلْتَبِسَ);
   **Hikmah 109** salah ketik "kurangya" → "kurangnya";
   **Hikmah 82** transliterasi `hazhzha ha` → `hazhzhaha`.
7. **Hikmah 98** — catatan varian dipertegas: OpenITI sendiri menulis
   «ثانيا» tanpa waw (paket menulis "pada sebagian salinan digital");
   matn memakai «وَثَانِيًا» dari pembanding.
8. **Hikmah 91 dan 95** — klaim pembanding paket (tanda kurung Iqazh pada
   bagian kedua Hikmah 91; bacaan «قضى عليك الذنب» tanpa ba pada Hikmah
   95) ditandai sebagai catatan paket yang belum dibuka ulang halaman demi
   halaman dalam audit ini, agar tidak terdengar terverifikasi penuh.

Di luar itu isi paket dipertahankan. Catatan varian/kerusakan transkripsi
paket yang terverifikasi benar terhadap OpenITI dan dipertahankan antara
lain: 76 (علامات/علامة), 79 (تعالى), 82 (النفس dari pembanding),
85 (ظاهرة/ظاهرها), 86 (أن/إن), 87 (تطوى/تطوي), 89 (بسيئة salah salin →
نسيئة), 92 (من عبد → من عبده), 96 (alif tanwin dilengkapi),
100 (penanda ms06 tidak masuk matn), 101 (أوحشت من خلفه rusak →
أوحشك من خلقه), 105 (عليك OpenITI/asy-Syarnubi vs عنك Iqazh yang dipakai
matn, dicatat terbuka), 107 (الطريق tunggal OpenITI vs الطرق jamak
pembanding yang dipakai), 108 (وصف pada Iqazh), 110 (ورزقك… الاستسلام
acuan vs مستسلما Iqazh), 111 (OpenITI rusak «أليس كل من ثبت تخليصه»,
matn dari pembanding), 112 (في hilang dan يخالف di OpenITI vs يخلف
pembanding yang dipakai), 114 (ينظر acuan vs نظر في Iqazh). Semua
dinyatakan per unit di `source_audit.text_basis`; tidak ada perbaikan
diam-diam dan tidak ada penggabungan klausa syarah lain secara diam-diam.

## Takhrij dan audit kutipan

Tidak ada kutipan langsung ayat/hadis pada Hikmah 76–115; audit tiap unit
menyatakannya eksplisit, sehingga tidak ada derajat hadis yang dinilai.
Gema makna dicatat sebagai gema, bukan kutipan lafaz, dan rujukannya
diperiksa: Hikmah 85 QS Ali Imran 3:185; 86 QS Fathir 35:10; 87 QS
al-Anbiya' 21:1; 95–96 QS az-Zumar 39:53; 97–98 QS Ibrahim 14:34;
99–100 QS Fathir 35:15; 102 QS Ghafir 40:60; 103 QS ar-Ra'd 13:28;
104 QS an-Nur 24:35; 105 dan 109 QS al-Baqarah 2:216; 106 QS Yusuf
12:100; 107 QS al-Jatsiyah 45:23 dan Shad 38:26; 108 QS al-Kahfi 18:110
(tanpa menyamakan kedudukan wali dengan nabi); 110 QS Ibrahim 14:7;
112 gema hadis sahih amal berkelanjutan meski sedikit (al-Bukhari dan
Muslim) sebagai gema, bukan lafaz matn; 114 QS al-Hasyr 59:18; 115 QS
al-Baqarah 2:115 dalam makna yang dipahami ulama, bukan dasar klaim
syuhud indrawi. Unit tanpa gema (76–84, 88, 90, 91, 93, 94, 101, 111,
113) menyatakan ketiadaannya agar tidak mengarang hubungan lafaz.

## Standar unit

Seluruh 40 unit: Arab berharakat editorial (Scheherazade New dari
generator), transliterasi berglos, terjemahan lengkap, syarah
**667–804 kata per unit** menurut hitungan validator (makna global +
penjelasan 6 frasa + faedah + penerapan pemuda + koreksi salah paham;
minimum 650) — angka pada docs paket lebih besar karena ikut menghitung
rujukan/judul frasa, dan selisih cara hitung itu dicatat di sini.
6 frasa syarah persis terdapat dalam matn, 7 faedah, 4 penerapan pemuda,
5 koreksi salah paham, 3 rujukan syarah per unit (Ghayts al-Mawahib
Ibnu Abbad ar-Rundi, Iqazh al-Himam Ibnu Ajibah hlm. 198–271 pada edisi
rujukan pembanding, Syarh asy-Syarnubi), pagar substansi (tasawuf bukan
fatwa; fana/kasyf/wali/karamah/wahdatul wujud dan perbedaan ulama dicatat
hormat, bukan takfir; tawakal/zuhud/uzlah tidak meninggalkan usaha,
pengobatan, dan tanggung jawab keluarga; dosa pada Hikmah 95–96 tetap
haram dan wajib ditaubati, bukan dianjurkan; takdir bukan fatalisme
pasif; relasi guru–murid tanpa kekerasan, pelecehan, atau ketaatan dalam
maksiat; kesedihan/kecemasan berat dirujuk kepada ahli), label persis
"Draf AI disunting Ren, belum ditinjau ahli independen." dan lisensi
persis "Lisensi terjemahan dan syarah menunggu keputusan proyek."
`shamela_urls` dikosongkan jujur karena edisi matn mandiri Al-Hikam di
Maktabah Syamilah tidak ditemukan pada pencarian proyek 24 Desember 2026.
Kartu katalog tetap kategori, judul Indonesia, subjudul pengarang —
judul asli, tombol hanya "Baca"; status Hikmah 1–115 hanya di
data/daftar isi (katalog `minutes` disesuaikan 180 → 276 sebanding
115/75 unit).

## Belum terverifikasi

Halaman cetak persis edisi Dar al-Iman untuk Hikmah 76–115; pembanding
cetak independen visual kata demi kata; harakat editorial belum ditinjau
ahli independen; sebagian rujukan syarah klasik (termasuk halaman Iqazh
al-Himam 198–271 dan klaim varian Ibnu Ajibah/asy-Syarnubi pada Hikmah
76, 79, 91, 95, 108, 110, 114) dari daftar isi/teks pembanding terindeks
dan catatan paket, tidak dibuka ulang halaman demi halaman dalam audit
ini. Satu kalimat dalam docs paket 106–115 ("Jangan unggah langsung ke
main tanpa izin ara") adalah catatan paket, bukan arahan proyek, dan
tidak diikuti sebagai instruksi; audit ini memang tidak mengunggah apa
pun sesuai tugasnya.

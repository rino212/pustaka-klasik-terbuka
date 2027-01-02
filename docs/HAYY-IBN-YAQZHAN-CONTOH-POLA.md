# Audit Contoh Pola — Hayy ibn Yaqzhan (Ibnu Thufail)

## Temuan sumber
- **Ada di Maktabah Syamilah**: `https://shamela.ws/book/9734`, *Hayy ibn Yaqzhan*, Muhammad bin Abd al-Malik bin Thufail al-Qaysi al-Andalusi (wafat 581 H), 30 halaman penomoran otomatis tidak sesuai cetakan. Teks Syamilah mulai langsung kisah «ذكر سلفنا الصالح» dan **tidak memuat surat muqaddimah** penulis. Halaman yang dibuka langsung: kartu buku dan `/book/9734/2` (peti, doa ibu, rusa menyusui, tanah berfermentasi, ruh-cermin matahari, hadis gambar Adam).
- **Muqaddimah** (surat kepada sahabat soal asrar al-hikmah al-masyriqiyyah) ada dalam edisi tahqiq Ahmad Amin, Dar al-Ma'arif, seri Dzakhair al-Arab 8 (1952; bundel bersama Hayy Ibnu Sina dan as-Suhrawardi). Yang dibuka: transkripsi pembanding paragraf bernomor di `https://www.mashraba.org/read/hayy-tufayl` dan halaman sumbernya `https://www.mashraba.org/read/hayy-tufayl/about`, yang menyatakan transkripsi Amin itu **belum terverifikasi**. OpenITI (0581IbnTufayl.HayyIbnYaqzan.Shamela0009734-ara1, menurut halaman sumber tersebut) juga tanpa muqaddimah. Wikisource Arab memuat teks kisah tanpa muqaddimah (dilihat lewat salinan/penyebutan sumber terbuka; halaman Wikisource persisnya tidak dibuka dalam pemeriksaan ini).
- **Hak**: matn Ibnu Thufail (wafat 581 H) domain publik. Tahqiq, catatan kaki, pengantar, dan terjemahan modern (termasuk Indonesia) tidak disalin. Syamilah hanya rujukan pembandingan, bukan salin massal. Terjemahan dan syarah tulisan baru proyek. Label persis "Draf AI disunting Ren, belum ditinjau ahli independen." Lisensi terjemahan dan syarah menunggu keputusan proyek.

## Unit contoh pola (5)
Pemecahan unit keputusan editorial proyek; batas mengikuti penomoran paragraf transkripsi Amin.
| ID | Judul | Batas | Syarah (kata) |
|---|---|---|---:|
| HAY-00.01 | Muqaddimah — Surat tentang Rahasia Hikmah Masyriqiyyah | Muqaddimah paragraf 1–4 | 926 |
| HAY-01.01 | Pulau di Khatulistiwa dan Iklim yang Paling Sedang | Kisah paragraf 33–40 | 893 |
| HAY-01.02 | Dua Riwayat Asal: Putri, Peti, dan Rusa yang Menyusui | Kisah paragraf 41–45 | 895 |
| HAY-01.03 | Tanah yang Berfermentasi dan Ruh sebagai Cahaya | Kisah paragraf 46–50 | 861 |
| HAY-01.04 | Jantung, Otak, Hati — dan Rusa yang Mengasuh | Kisah paragraf 51–57 | 853 |

Slug `hayy-ibn-yaqzhan-ibnu-thufail`, section_label "Bagian", unit_numbering "section". Syarah berimbang: Ibnu Thufail apa adanya; Asy'ari/Maturidi/Atsari/fuqaha, al-Ghazali, Ibnu Sina (karya senama dibedakan), Ibnu Rusyd hormat ber-atribusi; sains modern (iklim khatulistiwa, gugurnya generasi spontan Redi–Pasteur, etika hewan, psikologi anak); pagar bukan fatwa, fana/kasyf/syathahat perbedaan ulama bukan vonis takfir, takfir bukan wewenang pembaca, bukan vonis/kebencian/kekerasan/diskriminasi masa kini, hak warga utuh, kisah alegoris bukan fakta sejarah/sains, bayi dibuang bukan teladan.

Audit kutipan menonjol: QS al-Alaq 96:4–5 dan an-Nisa 4:113 di hamdalah; syathahat Bistami/Hallaj nisbat diperselisihkan; bait yang dikutip al-Ghazali nisbat penyair diperselisihkan (sering ke Ibnu al-Mu'tazz); gema QS al-Insan 76:1 dan al-Isra 17:85 ditandai gema bukan kutipan; hadis gambar Adam sahih Bukhari-Muslim, lafaz 'ala shuratih, dhamir diperselisihkan tafsirnya bukan tasybih, nomor sengaja tidak dicantumkan karena belum diverifikasi langsung.

## Peta total dan ritme usulan
Muqaddimah surat paragraf 1–32 = 4 unit (contoh pola baru unit pertamanya); kisah Syamilah 30 halaman otomatis ≈ 30 unit (satu halaman satu unit, batas digeser ke akhir adegan bila perlu). **Total ±34 unit**, ritme **10 unit per paket** (±4 paket termasuk contoh pola ini). Bagian tematik: 0 Muqaddimah, 1 Pulau dan Kelahiran, 2 Tumbuh bersama Rusa dan Kematian Rusa, 3 Api/Tubuh/Jiwa, 4 Alam/Benda Langit/Pencipta, 5 Uzlah dan Musyahadah, 6 Asal/Salaman/Kembali. Keputusan Rino yang ditunggu: pola cocok atau tidak, dan apakah muqaddimah diteruskan dari transkripsi Amin (perlu cocok cetakan fisik) atau kitab dimulai dari kisah seperti Syamilah/Wikisource.

## Validasi
Validasi programatis unit lulus (JSON, 6 frasa substring persis, struktur, kata syarah, label/lisensi). Generator/validator/build-check dijalankan di salinan repo lokal lama (bukan origin/main terbaru; klon terbaru gagal pemeriksaan risiko eksekusi sehingga isinya tidak dijalankan): build 499 berkas, **validator lulus penuh**, build-check mutakhir, 5 halaman unit + daftar isi tergenerasi. Ren wajib mengulang `node tools/build.mjs`, `node tools/validate.mjs`, `node tools/build.mjs --check` di main terbaru saat menggabungkan. Repo asli tidak diubah, tidak diunggah ke main.

## Belum terverifikasi
Transkripsi Amin belum terverifikasi (pernyataan situsnya), harakat editorial belum ditinjau ahli independen, halaman Syamilah persis paragraf 51–57 tidak dibuka, nomor hadis gambar Adam belum diverifikasi, varian redaksi antar-edisi belum dikolasi penuh, nisbat syathahat/bait/Waqwaq belum pasti. Ren mengaudit sebelum impor.

## Urutan impor
Paket contoh pola ini dulu (tambah entri katalog oleh Ren), lalu tranche berikutnya berurutan bila ara menyatakan pola cocok.

## Audit Ren atas contoh pola (2026-12-24, staging, belum live)
Vonis: cocok bersyarat sebagai contoh pola 5 unit. Syarat kelanjutan: keputusan Rino soal pola dan muqaddimah, serta verifikasi matn ke cetakan fisik edisi Ahmad Amin (atau edisi Gauthier 1900 yang domain publik) sebelum tranche massal, karena transkripsi Mashraba dinyatakan belum terverifikasi oleh situsnya dan Syamilah/OpenITI tidak memuat muqaddimah.
Koreksi saat impor selektif: title_original buku dan original katalog menjadi judul Arab حي بن يقظان; unit_numbering section menjadi unit agar Bagian 1.1-1.4 terbedakan di daftar isi/navigasi; judul Arab bagian dilengkapi harakat; awalan "Bagian N —" pada title_id bagian dihapus agar tidak dobel di daftar isi; pernyataan harakat belum ditinjau ahli dilengkapi pada HAY-00.01 dan HAY-01.01; kalimat audit QS al-'Alaq 96:4-5 diluruskan; sufiks templat faedah HAY-00.01 dibersihkan; audit hak dilengkapi status Ahmad Amin (wafat 1954, lewat hidup+70 di Indonesia, aparatnya tetap tidak disalin) dan ketiadaan teks Inggris Ockley/Bronnle.

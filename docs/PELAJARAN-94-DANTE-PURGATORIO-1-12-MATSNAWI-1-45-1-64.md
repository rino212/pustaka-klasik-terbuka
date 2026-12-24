# Pelajaran 94 — Dante Purgatorio 1–12 + Matsnawi 1.45–1.64 (delta gabungan direct-main)

Delta gabungan dari basis dante2734-staging (commit e24dfe7; katalog 28 judul; Inferno Dante selesai Kanto 1–34 upload_order 86; Matsnawi bait 1–797 upload_order 85), menggabungkan staging Matsnawi (matsnawi4564-staging) dan staging Dante (dantepurg112-staging). Katalog tetap 28 judul; entri Matsnawi upload_order 87 dan Dante upload_order 88, sehingga daftar terbaru-dulu menampilkan Dante lalu Matsnawi. Belum push, tanpa verifikasi live. Konflik berkas hasil generator (index.html, assets/app.js, data/books.json, halaman baca) diselesaikan dengan menjalankan generator dari sumber konten gabungan, bukan memilih salah satu staging mentah-mentah.

## Matsnawi Rumi 1.45–1.64

- Impor selektif 20 unit baru saja dari dua paket (01.45–01.54, 01.55–01.64); katalog/metadata utuh paket tidak diimpor. Bait 798–1157 (18 bait/unit), Ganjoor bagian 38–64, menyambung bait 797; elipsis enam bait bagian 29 antara unit 01.34–01.35 tetap dinyatakan terbuka.
- Koreksi audit utama: paket 01.55 membuka dengan bait 977 «کافر‌م من گر زیان کرده‌ست کس» yang sudah menjadi bait terakhir 01.54 (duplikat sambungan) dan melompati bait 986 «چونکه مال و ملک را از دل براند / زان سلیمان خویش جز مسکین نخواند» (terverifikasi langsung di Ganjoor bagian 50). Duplikat dibuang, bait 986 dimasukkan dengan transliterasi dan terjemahan baru, frasa syarah pertama dijangkarkan ulang ke bait itu, dan rujukan sumpah singa di global_meaning/misconceptions disesuaikan. Hasilnya 01.55 tepat bait 978–995 tanpa celah/duplikat.
- Batas bagian Ganjoor diverifikasi langsung untuk bagian 38, 39, 40, 41, 50, 58, 59, 61, 62, 63, 64; bagian 42–45 dan 51–57 tidak menampilkan teks pada pengambilan teks dan tetap dinyatakan dicocokkan via indeks/cermin di source_audit unit terkait. Label bagian 01.63 dikoreksi 62–63 menjadi 62 saja.
- Syarah 866–1.009 kata/unit, tepat 6 frasa persis matn, 7 faedah spesifik, takhrij jujur (la yuldaghu sahih muttafaq alaih; riwayat mengikat unta diperselisihkan; al-kasib habibullah tidak terbukti sahih; al-khalqu iyalullah dhaif; ucapan kesakitan dibuat-buat belum terverifikasi; ad-dunya sa'ah dhaif/belum terverifikasi — tidak ada dhaif disajikan sahih, nomor edisi hadis tidak dikarang).
- Normalisasi: slug per-unit mat-01-45…64 (paket memakai matsnawi-rumi), format bait 18 baris hemistich « / » seperti tranche 1.25–1.44, author/rights_status/source_name disamakan basis, rights source_audit dilengkapi atribusi Ganjoor CC BY-NC-SA 4.0 untuk kompilasi (matn Rumi domain publik), 4 jangkar quotation_audit yang tidak persis/tidak ada di unitnya (01.46, 01.47, 01.57, 01.63) diganti frasa persis matn, label "Draf AI disunting Ren, belum ditinjau ahli independen", pagar bukan fatwa/wahyu/takfir di intro dan penutup syarah tiap unit.
- Katalog: hanya entri Matsnawi diperbarui (Muqaddimah + Daftar 1 bait 1–1157, belum lengkap, 405 menit), upload_order 87.
- Terbuka: vokalisasi Persia belum ditinjau ahli, kolasi antar-edisi belum dilakukan, penomoran Ganjoor bisa bergeser ±1 dari Nicholson, teks bagian yang hanya tercermin perlu cek ulang langsung di Ganjoor sebelum terbit, elipsis enam bait bagian 29 tetap terbuka.

## Dante — Purgatorio Kanto 1–12

- Sumber: teks Italia langsung dari Project Gutenberg eBook #1012, *La Divina Commedia di Dante* (rilis 1 Agustus 1997; berkas teks pembaruan 29 Oktober 2024), domain publik. Terjemahan Indonesia baru dibuat langsung dari Italia; terjemahan Inggris Longfellow (wafat 1882) dan Cary (wafat 1844) hanya pembanding bila perlu dan tidak disalin sebagai basis.
- Pagar teologi: puisi teologi Kristen abad ke-14 — bukan fatwa atau dalil Islam, bukan vonis atas orang masa kini; dibaca sebagai sastra klasik, dengan catatan konteks sejarah tegas di tiap kanto (termasuk Kanto 28 Inferno yang tetap utuh). Rima terza rima dan metrum endecasillabo tidak dipertahankan dalam terjemahan Indonesia dan dinyatakan terbuka; satu terzina (tiga baris) menjadi satu paragraf sejajar Italia–Indonesia.
- Total 1.677 baris dalam 567 paragraf terzina; status buku: Inferno Kanto 1–34 selesai dan Purgatorio Kanto 1–12 dapat dibaca, belum lengkap (100 kanto), next_label Purgatorio Kanto 13; katalog 460 menit, upload_order 88.

| Kanto | Judul | Baris | Paragraf |
|---|---|---:|---:|
| 1 | Pantai Api Penyucian dan Penjaga Tua | 136 | 46 |
| 2 | Perahu Jiwa dan Casella | 133 | 45 |
| 3 | Manfredi dan Belas Kasih | 145 | 49 |
| 4 | Tanjakan Curam dan Belacqua | 139 | 47 |
| 5 | Mati karena Kekerasan, Buonconte dan Pia | 136 | 46 |
| 6 | Sordello dan Seruan atas Italia | 151 | 51 |
| 7 | Lembah Para Pangeran | 136 | 46 |
| 8 | Malaikat Penjaga dan Ular | 139 | 47 |
| 9 | Mimpi Elang dan Gerbang Api Penyucian | 145 | 49 |
| 10 | Teras Kesombongan dan Ukiran Kerendahan Hati | 139 | 47 |
| 11 | Doa Bapa Kami dan Kesombongan Nama | 142 | 48 |
| 12 | Contoh Kesombongan di Lantai | 136 | 46 |

## Katalog dan validasi

- Katalog tetap 28 judul. Terbaru dulu: Dante upload_order 88, Matsnawi 87 (di atas basis 86/85). Daftar semua judul 15 per halaman terbaru dulu; Paling banyak dibaca 5 Klasik Dunia + 5 Khazanah Islam.
- Standar tidak regresi: kartu katalog hanya kategori, judul Indonesia, subjudul pengarang — judul asli, dan tombol Baca di kanan bawah tanpa pill/kolom putih; footer Syamil Pustaka dengan penghitung pengunjung kecil; admin/config.yml base_url Worker aktif https://pustaka-klasik-terbuka-auth.rino-rinaldi2.workers.dev; reader geser kanan = berikutnya, kontrol ringkas, zoom/landscape; hero teks kecil.
- Validasi di staging gabungan: `node tools/build.mjs`, `node tools/validate.mjs`, dan `node tools/build.mjs --check` lulus; simulasi overlay delta di atas salinan basis menghasilkan pohon identik staging gabungan (diff kosong, tanpa penghapusan berkas).

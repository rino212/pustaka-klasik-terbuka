# Audit Contoh Pola — Matsnawi Ma'nawi (Jalaluddin Rumi)

## Bahasa dan temuan sumber
- **Matsnawi berbahasa Persia (Farsi), bukan Arab.** Muqaddimah tiap daftar prosa (Daftar 1, 3, 4 Arab; Daftar 2, 5, 6 Persia menurut literatur yang diperiksa), bait-baitnya Persia. Field `arabic_vocalized` dipakai teks asli Persia/Arab dan dinyatakan terbuka di intro/source_audit tiap unit; vokalisasi Ganjoor/editorial belum ditinjau ahli bahasa Persia.
- **Maktabah Syamilah tidak memuat teks Matsnawi Persia** dalam pemeriksaan ini: pencarian menemukan hanya rujukan bibliografis (mis. Hadiyyat al-'Arifin shamela.ws/book/3003/972 menyebut al-Matsnawi منظوم فارسي), katalog manuskrip Khizanat at-Turats, dan biografi al-A'lam az-Zirikli. Karena itu `shamela_urls` dikosongkan jujur. Terjemahan Arab modern di archive.org (Ibrahim ad-Dasuqi Syita, dari edisi Isti'lami) adalah karya modern berhak cipta, tidak disalin.
- **Teks Persia**: Ganjoor, Daftar 1 bagian 1 سرآغاز 34 bait (https://ganjoor.net/t6e?p=7893), bagian 2 kisah raja dan budak perempuan 20 bait (http://ganjoor.net/t6e?p=7894), bagian 3 23 bait (https://ganjoor.net/moulavi/masnavi/daftar1/sh3). Halaman-halaman itu dibuka langsung.
- **Muqaddimah Daftar 1**: prosa Arab dari https://shamsrumi.com/molana/poem/masnavi/first-book/introduction yang menyatakan berdasar naskah Konya 677 H (katib Muhammad bin Abdullah al-Qunawi); terjemahan Persia di halaman itu (Kazim Bargnisi) tidak disalin. Pujian panjang Husamuddin diringkas terbuka dengan [...] di unit muqaddimah.
- **Hak**: matn Rumi (wafat 672 H) domain publik. Edisi kritis Nicholson (The Mathnawi of Jalalu'ddin Rumi, 1925–1940) hanya rujukan bibliografis; terjemahan Inggrisnya dan terjemahan Indonesia beredar tidak disalin. Terjemahan dan syarah tulisan baru proyek. Label persis "Draf AI disunting Ren, belum ditinjau ahli independen." Lisensi terjemahan dan syarah menunggu keputusan proyek.

## Skala dan opsi kelanjutan (keputusan Rino)
Enam daftar, sekitar 25.632 bait menurut edisi Nicholson (Daftar 1: 4.003; 2: 3.810; 3: 4.810; 4: 3.855; 5: 4.238; 6: 4.916; hitungan edisi lain berbeda, sebagian naskah memuat bait tambahan). Pada ritme contoh pola sekitar 18 bait per unit: Daftar 1 saja sekitar 222 unit (sekitar 23 paket isi 10), seluruh kitab sekitar 1.424 unit (sekitar 143 paket) — proyek sangat besar, lebih besar dari Al-Fisal.
Opsi: (a) **Daftar 1 saja bertahap** 10 unit per paket sampai tamat Daftar 1, lalu nilai ulang — rekomendasi bila Rino ingin urutan utuh; (b) **pilihan kisah tematik** sekitar 50–80 unit dari kisah-kisah terkenal keenam daftar, dinyatakan terbuka bukan kitab utuh — rekomendasi bila Rino ingin bacaan selesai dalam waktu wajar; (c) utuh enam daftar bertahap jangka panjang. Ara yang memilih; contoh pola ini tidak mengunci salah satunya.

## Unit contoh pola (5)
Pemecahan unit keputusan editorial proyek; batas mengikuti bagian Ganjoor.
| ID | Judul | Batas | Syarah (kata) |
|---|---|---|---:|
| MAT-00 | Muqaddimah Daftar 1 — Kitab sebagai Akar Segala Akar Agama | Prosa Arab muqaddimah, elipsis terbuka | 902 |
| MAT-01.01 | Ney-nama: Dengarkan Seruling | Daftar 1 bait 1–18 | 876 |
| MAT-01.02 | Putuskan Ikatan Emas dan Perak | Bait 19–34 | 889 |
| MAT-01.03 | Raja dan Budak Perempuan yang Sakit | Bait 35–54 | 867 |
| MAT-01.04 | Doa Raja dan Tamu Gaib | Bait 55–77 | 896 |

Slug `matsnawi-rumi`, section_label "Daftar", unit_numbering "section". Syarah berimbang dengan pagar tasawuf: bukan fatwa, fana/kasyf/wali/syathahat perbedaan ulama bukan vonis takfir, takfir bukan wewenang pembaca, cinta ilahi alegoris bukan pembenaran hubungan terlarang, sama'/musik perbedaan ulama, uzlah bukan meninggalkan tanggung jawab/obat, doa bukan pengganti ikhtiar medis, mimpi bukan dalil hukum, alegori bukan fakta, bukan vonis/kebencian/diskriminasi masa kini, hak warga utuh, budak perempuan diterjemahkan eksplisit dengan pagar perbudakan historis tidak boleh diikuti.

Audit kutipan menonjol: muqaddimah iqtibas/gema QS 24:35, 2:26, 80:13–16, 56:79, 41:42 dengan pagar klaim penulis bukan wahyu dan Matsnawi tidak disamakan Al-Qur'an; varian bait 1 beshno in ney (Ganjoor/Nicholson) vs beshno az ney (populer); Majnun kisah sastra; kharra Musa sa'iqan QS 7:143; istitsna gar Khuda khwahad QS 18:23–24; Masih penyembuh izin Allah QS 3:49/5:110; "engkau Musthafa aku Umar" perbandingan sastra bukan klaim kenabian. Tidak ada hadis langsung pada bait 1–77, dinyatakan eksplisit per unit; nomor hadis tidak dikarang.

## Validasi
Digabung sementara ke salinan repo reset origin/main faeedc2 (katalog tidak diubah; Ren menambah entri katalog saat impor): build 1.799 berkas, validator lulus penuh, build-check mutakhir, daftar isi + 5 halaman baca Matsnawi tergenerasi. Repo asli tidak diubah, tidak diunggah ke main.

## Belum terverifikasi
Keahlian bahasa Persia penyusun draf (vokalisasi, idiom, dan nuansa bait perlu peninjau Persia), kolasi varian antar-edisi (Nicholson, Isti'lami, naskah Konya 677) belum dilakukan bait demi bait, elipsis muqaddimah perlu audit Ren, penomoran bait mengikuti Ganjoor/bagian dan hitungan Nicholson dapat bergeser 1 bait antar-edisi, nisbat kisah/ucapan dalam bait lanjutan belum diaudit.

## Urutan impor
Paket contoh pola ini dulu (Ren menambah entri katalog), lalu tranche berikutnya berurutan sesuai opsi yang dipilih ara.

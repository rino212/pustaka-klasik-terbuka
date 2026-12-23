# Pelajaran 54 — Katalog populer, daftar semua judul, Frankenstein Bab 1–4, Al-Hikam Hikmah 6–35

Beranda tidak lagi menampilkan seluruh kartu katalog sekaligus. Bagian
**Paling banyak dibaca** menampilkan lima kartu Klasik Dunia dan lima kartu
Khazanah Islam. Urutannya berdasarkan kunjungan halaman daftar isi tiap buku
per sesi sejak penghitung per buku dipasang (layanan Abacus yang sama dengan
penghitung pengunjung footer, kunci `buku-<slug katalog>`). Sebelum datanya
terkumpul, atau bila layanan gagal/timeout, urutan katalog yang tampil —
dinyatakan jujur di bawah judul bagian itu.

Di bawahnya, **Daftar semua judul** berbentuk daftar isi ringkas yang dapat
diklik ke daftar isi tiap buku, 15 judul per halaman dengan tombol
Sebelumnya/Berikutnya dan nomor halaman. Pencarian dan filter koleksi tetap
bekerja: pencarian menyembunyikan bagian populer dan daftar menampilkan hasil
pencarian; filter koleksi menyembunyikan subbagian populer koleksi lain.
Judul yang belum dapat dibaca tampil tanpa tautan dan ditandai
"Dalam penyiapan".

Kartu populer tetap ringkas: kategori, judul Indonesia, subjudul
pengarang — judul asli, tombol "Baca" di kanan bawah, tanpa kolom putih
atau pill status. Bentuk ini, jumlah 5 + 5, 15 judul per halaman,
penghitung per buku, dan `base_url` Worker aktif panel admin dikunci
validator agar tidak regresi oleh paket berikutnya.

Privasi: hitungan per buku dan pengunjung beranda memakai Abacus; keterangan
lengkapnya di halaman Tentang Proyek. Angka menghitung kunjungan/sesi sejak
penghitung dipasang, bukan pengunjung unik dan bukan penilaian kualitas.

## Frankenstein Bab 1–4

Bab 1–4 edisi 1831 (Gutenberg #42324) menyusul Surat 1–4: 62 paragraf,
teks Inggris persis paragraf sumber tanpa pemecahan editorial, keterangan
ilustrasi Bab 3 dikeluarkan dari teks baca dan dicatat. Penomoran Surat dan
Bab yang sama-sama 1–4 dipisahkan dengan `sort_order`, `toc_label`,
`kicker_label`, dan `nav_label` generik di generator, sehingga daftar isi
menampilkan Surat 1–4 lalu Bab 1–4 dan penanda berikutnya "Bab 5".

## Al-Hikam Hikmah 6–35

Tiga paket Hikmah 6–15, 16–25, dan 26–35 diaudit selektif; hanya unit baru
yang diimpor. Paket 26–35 ternyata bergeser +2 (mengulang Hikmah 24–25),
sehingga unitnya dipetakan ulang, duplikat dibuang, dan Hikmah 33–35 ditulis
baru penuh. Hikmah 16 mengikuti OpenITI; dua klausa tambahan Ibnu Ajibah/
asy-Syarnubi dicatat terbuka dan tidak digabung diam-diam. Kawasan
transkripsi rusak dilengkapi pembanding dan dinyatakan per unit. Syarah
751–932 kata per unit. Rincian di `docs/AL-HIKAM-HIKMAH-6-35-AUDIT.md`.

# Ruang Khusus — buku terenkripsi, kunci diminta kepada admin

Menu **Ruang Khusus** (`halaman/ruang-khusus.html`) menampung buku
bertema dewasa/berpolemik di luar katalog utama. Sejak keputusan admin
30 Desember 2026, buku di ruang ini **terenkripsi sungguhan**: yang
tersimpan di repositori dan situs hanya teks sandi (ciphertext).
Judul, pengarang, alasan penempatan, dan isi buku tidak terbaca tanpa
frasa kunci admin. Ini bukan lagi sekadar penghalang tampilan.

## Mekanisme

- Enkripsi dilakukan **di mesin admin** dengan
  `tools/enkripsi-ruang-khusus.mjs`: PBKDF2-SHA256 600.000 iterasi
  menurunkan kunci AES-256-GCM dari frasa kunci admin; salt acak
  16 byte per buku, IV acak 12 byte per muatan (meta + tiap unit).
- Hasilnya `content/ruang-khusus/paket.json` — hanya `id` buram
  (`rk-…`), salt, IV, dan ciphertext. Berkas inilah satu-satunya yang
  masuk repo.
- Generator (`tools/build.mjs`) dan CI **tidak memegang kunci**;
  generator menyalin paket apa adanya ke `data/ruang-khusus.json`.
- Browser pembaca (`assets/ruang-khusus.js`, WebCrypto) membuka
  sandi sesudah peringatan isi + konfirmasi 18+ dan frasa kunci yang
  diminta pembaca kepada admin. Kunci salah gagal bersih tanpa
  menampilkan isi apa pun.
- Frasa kunci tersimpan hanya selama sesi peramban
  (`sessionStorage`); tombol **Kunci kembali** menghapusnya.
- Validator menolak: buku `restricted: true` di katalog (plaintext),
  field plaintext apa pun di paket, berkas lain di
  `content/ruang-khusus/`, KDF/cipher di bawah standar, dan paket
  hasil generate yang tidak sama persis dengan sumbernya.

## Cara admin memberi kunci

1. Pembaca meminta kunci kepada admin (mis. lewat pesan pribadi).
2. Admin menilai peminta: dewasa, paham konteks isi, bukan murid
   yang belum cukup umur.
3. Admin menyampaikan frasa kunci lewat saluran pribadi, tidak di
   tempat publik, dan mengingatkan: jangan diteruskan, isi sesudah
   dibuka bisa disalin — kepercayaan adalah pagar terakhirnya.
4. Bila kunci bocor/terlalu menyebar: **ganti kunci** (di bawah).

## Menambah buku dari inbox privat

Plaintext buku restricted tetap di inbox privat/mesin admin, **tidak
pernah** masuk repo publik — termasuk katalog, daftar isi, dan HTML.

1. Siapkan berkas plaintext lokal berbentuk
   `{ "books": [ { title, author, original, category, reason,
   description, color, units: [ { title, original_label,
   original_lang, original_dir, paragraphs: [{original, indonesian}],
   notes } ] } ] }`.
2. Jalankan di mesin admin:
   `node tools/enkripsi-ruang-khusus.mjs --masuk <plaintext-privat.json> --kunci-file <kunci-admin.txt> --keluar content/ruang-khusus/paket.json`
   (bila menambah buku, berkas masuk harus memuat **semua** buku
   Ruang Khusus, karena paket ditulis ulang utuh).
3. `node tools/build.mjs && node tools/validate.mjs`, lalu unggah
   paket + hasil generate. Periksa tidak ada plaintext judul/isi di
   berkas yang didorong.

## Mengganti kunci

Ganti kunci = enkripsi ulang: buat frasa kunci baru, jalankan alat
enkripsi lagi atas plaintext privat yang sama dengan kunci baru,
unggah paket baru. Kunci lama langsung tidak bisa membuka paket
baru. Sampaikan kunci baru hanya kepada peminta yang masih disetujui.

## Batas jujurnya

- Kunci bisa diteruskan pemegangnya kepada orang lain; tidak ada
  cara teknis mencegahnya pada situs statis.
- Sesudah dibuka di browser, isi bisa disalin/diunduh pembaca.
- Konfirmasi 18+ adalah pernyataan pembaca, bukan verifikasi
  identitas; yang sungguh menjaga adalah keputusan admin memberi
  kunci.
- Ciphertext memang publik (repo/situs terbuka): keamanannya
  bertumpu pada kekuatan frasa kunci + PBKDF2 600.000 iterasi.
  Jangan memakai kunci pendek/tertebak.
- `noindex` tetap terpasang agar mesin pencari tidak mengindeks
  halaman Ruang Khusus.

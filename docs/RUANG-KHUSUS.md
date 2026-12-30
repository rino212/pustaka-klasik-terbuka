# Ruang Khusus — buku sensitif/berpolemik di luar katalog utama

Menu **Ruang Khusus** (`halaman/ruang-khusus.html`) menampung buku yang
keputusannya ditempatkan di luar katalog utama karena tema dewasa,
polemik, atau pandangan sejarah yang dapat menyinggung. Buku di ruang ini
dibaca dengan konteks sejarah dan sikap kritis; isinya bukan vonis atas
orang atau komunitas masa kini, bukan ajaran proyek, dan bukan panduan
untuk ditiru.

## Cara menandai sebuah buku

Di entri buku pada `content/catalog.json` tambahkan:

```json
"restricted": true,
"restricted_reason": "Alasan singkat penempatan, tampil pada peringatan isi.",
"restricted_min_age": 18
```

`restricted_reason` wajib bila `restricted: true` (validator menolak
tanpa alasan); `restricted_min_age` boleh dikosongkan (bawaan 18) dan
tidak boleh di bawah 18. Field yang sama tersedia di panel editor
(`admin/config.yml`, koleksi Katalog & Beranda). Penandaan adalah
keputusan admin proyek — generator tidak menandai buku apa pun sendiri.

Lalu jalankan `node tools/build.mjs` dan `node tools/validate.mjs`.

## Apa yang terjadi pada buku bertanda

- Tidak masuk `assets/app.js` dan `data/books.json`, sehingga tidak
  tampil di **Paling banyak dibaca**, **Daftar semua judul**, hitungan
  judul katalog, maupun **pencarian katalog** di beranda.
- Hanya didaftar di `halaman/ruang-khusus.html`, tertutup bawaan:
  peringatan isi dan konfirmasi usia 18+ dulu, baru daftar tampil.
  Konfirmasi tersimpan hanya selama sesi peramban
  (`sessionStorage`, kunci `pkt-ruang-khusus-18`).
- Daftar isi dan setiap bab/unit bacaannya memuat
  `<meta name="robots" content="noindex, nofollow">` dan gerbang yang
  sama, jadi alamat langsung pun membuka dengan peringatan dulu.
- Tidak ikut penghitung kunjungan per buku (tidak bisa naik ke
  Paling banyak dibaca).
- Validator mengunci semuanya: buku bertanda yang bocor ke
  `assets/app.js`, `data/books.json`, atau `index.html`, halaman
  bacaan tanpa `noindex`/gerbang, atau penandaan tanpa alasan membuat
  validasi gagal.

## Batas jujurnya — ini bukan privat sungguhan

Situs ini statis (GitHub Pages, tanpa server dan tanpa login pembaca).
Ruang Khusus adalah **penghalang tampilan**, bukan kunci:

- Teks buku tetap ada di berkas HTML dan di repositori terbuka; siapa
  pun yang tahu alamat langsungnya dapat membukanya, dan konfirmasi
  usia adalah pernyataan pembaca, bukan verifikasi identitas.
- `noindex` meminta mesin pencari tidak mengindeks; kepatuhannya
  sukarela dan tidak menghapus alamat dari riwayat/tautan orang lain.
- Tidak ada PIN: PIN pada situs statis hanya rasa aman semu karena
  pemeriksaannya berjalan di peramban pembaca.

Privat sungguhan — hanya pembaca terdaftar yang bisa membuka —
memerlukan login dan server (mis. VPS/hosting dinamis), bukan sekadar
menu tersembunyi. Selama situs statis, perlakukan penempatan di Ruang
Khusus sebagai keputusan editorial "tidak ditampilkan di katalog
utama", bukan kerahasiaan.

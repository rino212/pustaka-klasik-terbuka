# Pelajaran 30 — Lakhes Bab 1–2, Shaid al-Khatir Khathirah 86–105, dan Kartu Katalog Tanpa Pill Status

Basis: commit 41635e7 (*Ion* selesai, *Shaid al-Khatir* Muqaddimah dan Khathirah 1–85, kartu katalog ringkas satu panel). Paket kumulatif Khathirah 96–105 diimpor sekali secara selektif: hanya unit baru 86–105 dan dokumen audit 86–95/96–105 yang diambil. Unit lama 66–85 dalam paket tidak diimpor karena meregresi koreksi audit Ren, dan katalog paket tidak diimpor karena memundurkan *Ion* menjadi Bab 1–2; unit 00–85 basis, *Ion* selesai, dan *Euthyphro* selesai dipertahankan utuh.

## Kartu katalog dipotong lagi

Sesuai tangkapan layar Rino, pill/kolom keterangan putih status (mis. “Selesai — Muqaddimah …”) dihilangkan dari kartu. Setiap kartu kini hanya memuat kategori koleksi, judul, subjudul/judul asli atau teks Arab, dan tombol “Baca” di sudut kanan bawah; tinggi panel dipendekkan (min-height 165px). Status tetap ada di data katalog, metadata buku, dan daftar isi, hanya tidak tampil di kartu. Struktur dikunci di generator dan validator: `pill status`, `${book.status}` pada kartu, dan CSS `.pill` dilarang; `book-body` tetap dilarang dan `cover-foot` tetap wajib.

## Lakhes Bab 1–2

Plato, *Laches*, terjemahan Benjamin Jowett, Project Gutenberg eBook #1584 (terverifikasi dari halaman katalog dan kepala teks Gutenberg); pengantar Jowett tidak diterjemahkan sebagai isi dialog. Judul Indonesia *Lakhes*, slug berkas `laches`, daftar isi `baca/lakhes.html`.

- Bab 1 “Dua Ayah Mencari Pendidikan Terbaik: Guru Anggar Bersenjata dan Dua Jenderal yang Berbeda Pendapat”, 21 paragraf LAC-1.01–1.21, 2.659 kata Inggris / 2.125 kata Indonesia.
- Bab 2 “Bukan Suara Terbanyak, Melainkan Pengetahuan: Apa Itu Keberanian?”, 24 paragraf LAC-2.01–2.24, 3.486 kata Inggris / 2.856 kata Indonesia, berakhir pada tawaran definisi kedua “daya tahan jiwa” sebagai jembatan bab berikutnya.
- Pemecahan giliran bicara panjang pada batas kalimat dinyatakan terbuka di catatan penerjemah. Label draf terjemahan AI disunting Ren, belum ditinjau editor manusia independen; lisensi menunggu keputusan proyek.

## Audit Shaid al-Khatir Khathirah 86–105

Syarah 762–910 kata per unit. Syamilah shamela.ws/book/12028 halaman 224–260 dibuka langsung satu per satu dalam audit ini tanpa batas akses; matn cocok, termasuk kurung siku Khathirah 90/105 dan elipsis 86. Koreksi diterapkan antara lain: label penyunting menjadi Ren dan ejaan as-Samahi diseragamkan di semua unit; rentang halaman Syamilah dilengkapi; pagar substansi diperjelas (bukan vonis kafir orang sekarat, bukan meremehkan nikah/keluarga, metafora penyakit bukan nasihat medis, upah mengajar dan musik/tarian diperselisihkan ulama, hiperbola menyakiti diri bukan anjuran, hudud bukan main hakim sendiri, kisah meminta jihad bukan larangan jihad/vonis murtad). Takhrij lemah/tanpa sanad dinyatakan jujur; harakat editorial belum ditinjau ahli kata demi kata terhadap cetakan fisik.

Katalog: 16 judul, delapan buku selesai termasuk *Ion*, *Lakhes* Bab 1–2, *Shaid al-Khatir* Muqaddimah dan Khathirah 1–105, semua tombol hanya “Baca” tanpa pill status. Generator dan validator dijalankan lokal; verifikasi halaman hidup mengikuti jadwal malam.

# Pelajaran 01 — Menambah Bab 1 *Pembelaan Sokrates*

Selamat, Rino. Situs Pustaka Klasik Terbuka sudah hidup. Pada pelajaran pertama ini kita tidak menambah banyak judul kosong; kita menambahkan **satu bacaan nyata yang selesai**: Bab 1 editorial *Pembelaan Sokrates* karya Plato.

Bab ini berisi tepat **12 paragraf pertama** pidato Sokrates, dari “How you, O Athenians...” sampai tepat sebelum ia beralih menjawab golongan penuduh kedua. Pembaca dapat memilih mode **Bahasa Indonesia**, **Berdampingan**, atau **Teks Inggris**, mengubah ukuran huruf, memakai mode gelap, dan menandai bab sebagai selesai.

## Apa yang ditambahkan?

Paket pembaruan ini berisi delapan file baru atau berubah:

| File | Fungsi dengan bahasa sederhana |
|---|---|
| `baca/apology-bab-1.html` | Halaman yang dibuka pembaca untuk membaca Bab 1. |
| `content/klasik-dunia/apology-plato/book.json` | Kartu identitas buku: judul, pengarang, sumber, status hak, status kualitas, dan daftar bab. |
| `content/klasik-dunia/apology-plato/bab-01.json` | Gudang data Bab 1: 12 paragraf Inggris dan Indonesia yang berpasangan. |
| `assets/app.js` | Mengubah kartu *Pembelaan Sokrates* di katalog agar mempunyai tombol **Baca Bab 1**. |
| `assets/styles.css` | Menambah gaya tombol baca agar selaras dengan tampilan situs. |
| `docs/PELAJARAN-01-APOLOGY.md` | Panduan pelajaran ini. |
| `README.md` | Memperbarui status proyek. |
| `docs/ROADMAP.md` | Menandai fondasi dan Bab 1 pada peta jalan. |

## Mengapa ada file HTML dan JSON?

Bayangkan begini:

- **HTML** adalah ruang bacanya: tempat pembaca duduk dan membaca.
- **JSON** adalah arsip rapi di belakang ruang baca: teks disimpan per paragraf dengan nomor tetap `APO-1.01` sampai `APO-1.12`.
- **JavaScript** (`app.js`) adalah petugas katalog yang menampilkan kartu buku dan tombol baca.
- **CSS** (`styles.css`) adalah penata warna, jarak, dan bentuk tombol.

Memisahkan ruang baca dan arsip membuat proyek lebih permanen. Kelak data JSON yang sama dapat dipakai untuk membuat EPUB, aplikasi, pencarian isi, atau panel admin tanpa menerjemahkan ulang.

## Struktur folder

Setelah paket diunggah, bagian baru repositori akan tampak seperti ini:

```text
pustaka-klasik-terbuka/
├── baca/
│   └── apology-bab-1.html
├── content/
│   └── klasik-dunia/
│       └── apology-plato/
│           ├── book.json
│           └── bab-01.json
├── assets/
│   ├── app.js
│   └── styles.css
├── docs/
│   ├── PELAJARAN-01-APOLOGY.md
│   └── ROADMAP.md
└── README.md
```

Folder adalah cara mengelompokkan file. Alamat halaman baca mengikuti struktur foldernya: folder `baca` lalu file `apology-bab-1.html`.

## Cara mengunggah lewat GitHub web

1. Unduh file `Pustaka-Klasik-Terbuka-Pelajaran-01-Apology.zip`.
2. Ekstrak ZIP itu di laptop.
3. Buka repositori `pustaka-klasik-terbuka` di GitHub.
4. Klik **Add file → Upload files**.
5. Seret **isi folder hasil ekstrak** ke area unggahan. Jangan menyeret file ZIP-nya, dan jangan menyeret satu folder pembungkus tambahan.
6. Periksa daftar file yang akan diunggah. File lama seperti `assets/app.js`, `assets/styles.css`, `README.md`, dan `docs/ROADMAP.md` akan diperbarui; file Bab 1 akan ditambahkan.
7. Pada kolom commit message, tulis persis:

```text
Tambah Bab 1 Pembelaan Sokrates
```

8. Klik **Commit changes**.

Commit adalah catatan resmi perubahan. Pesan commit membantu kita mengingat apa yang berubah dan kapan perubahan itu dilakukan.

## Cara memeriksa hasilnya

Tunggu beberapa menit agar GitHub Pages menerbitkan perubahan, lalu buka:

<https://rino212.github.io/pustaka-klasik-terbuka/baca/apology-bab-1.html>

Periksa empat hal:

1. Judul **Pembelaan terhadap Tuduhan Lama** tampil.
2. Tombol **Bahasa Indonesia**, **Berdampingan**, dan **Teks Inggris** bekerja.
3. Paragraf terakhir bernomor `APO-1.12`.
4. Dari beranda, kartu *Pembelaan Sokrates* mempunyai tombol **Baca Bab 1**.

Jika halaman lama masih tampil, muat ulang dengan `Ctrl + F5` di laptop atau tutup lalu buka kembali tab di HP.

## Jika ada yang keliru: mengembalikan revisi

Git menyimpan riwayat perubahan, jadi kesalahan tidak harus menjadi bencana.

Secara konsep:

1. Buka tab **Commits** atau riwayat commit di repositori.
2. Temukan commit **Tambah Bab 1 Pembelaan Sokrates**.
3. Lihat file apa saja yang berubah pada commit itu.
4. Untuk pelajaran ini, cara paling aman adalah jangan menghapus file secara membabi buta. Catat masalahnya, lalu kita buat commit perbaikan berikutnya.
5. Bila suatu saat perubahan benar-benar harus dibatalkan, Git dapat membuat commit baru yang membalik perubahan lama. Riwayatnya tetap terlihat, sehingga kita tahu apa yang pernah terjadi.

Itulah salah satu kekuatan Git: proyek dapat maju perlahan, tetapi setiap langkah tercatat dan dapat ditelusuri.

## Status terjemahan

Bab ini adalah **draf terjemahan AI yang disunting Ren** dan belum melalui editor manusia independen. Label itu sengaja ditampilkan di halaman baca. Lisensi terjemahan juga masih menunggu keputusan proyek.

Sumber teks Inggrisnya adalah *Apology* karya Plato dalam terjemahan Benjamin Jowett, Project Gutenberg eBook #1656. Project Gutenberg disebut secara faktual sebagai sumber teks.

## Langkah berikutnya

Setelah Bab 1 ini berhasil tampil di situs, pelajaran berikutnya dapat memilih salah satu:

- melanjutkan *Apology* ke bab editorial berikutnya;
- menambah satu matn Islam pendek sebagai bacaan pertama Khazanah Islam;
- atau mempelajari cara mengedit satu paragraf langsung dari GitHub.

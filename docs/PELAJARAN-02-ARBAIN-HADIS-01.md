# Pelajaran 02 — Hadis 1 Al-Arba‘in an-Nawawiyah

Pelajaran ini membuka koleksi **Khazanah Islam** dengan bacaan pertama yang benar-benar dapat dibaca: Imam an-Nawawi, *Al-Arba‘in an-Nawawiyah*, Hadis 1 tentang niat.

Bab 1 *Pembelaan Sokrates* sudah hidup di situs. Paket ini menambahkan Hadis 1; sebelum Anda mengunggahnya, Hadis 1 belum diklaim sudah ada di GitHub.

## File dalam paket dan maknanya

| File | Fungsi |
|---|---|
| `baca/arbain-hadis-01.html` | Halaman pembaca Hadis 1: teks Arab berharakat, transliterasi, terjemahan, penjelasan per frasa, takhrij, dan catatan sumber. |
| `assets/fonts/ScheherazadeNew-Regular.ttf` | Font Arab Scheherazade New yang disimpan di repositori sendiri agar teks Arab tetap rapi dan dapat tampil offline. |
| `assets/styles.css` | Gaya tampilan situs, kini termasuk pendaftaran font Arab lokal. |
| `assets/app.js` | Katalog beranda; kartu *Al-Arba‘in an-Nawawiyah* kini berstatus “Hadis 1 dapat dibaca” dan mempunyai tombol baca. |
| `content/khazanah-islam/arbain-nawawiyah/book.json` | Metadata kitab: pengarang, sumber rujukan, audit hak, label kualitas, dan daftar hadis. |
| `content/khazanah-islam/arbain-nawawiyah/hadis-01.json` | Data terstruktur Hadis 1: teks Arab, transliterasi, terjemahan, penjelasan, takhrij, dan audit sumber. |
| `docs/PELAJARAN-02-ARBAIN-HADIS-01.md` | Panduan ini. |
| `README.md` | Penjelasan utama repositori yang diperbarui. |
| `docs/ROADMAP.md` | Peta jalan yang diperbarui. |

## Cara mengunggah

1. Ekstrak ZIP Pelajaran 02 di laptop.
2. **Masuk ke dalam folder hasil ekstrak** sampai terlihat folder `assets`, `baca`, `content`, `docs`, dan file `README.md`.
3. Pilih semuanya dengan **Ctrl+A**. Yang diunggah adalah **isi folder**, bukan folder luarnya dan bukan file ZIP-nya. Inilah pelajaran dari unggahan Pelajaran 01 yang sempat bersarang.
4. Buka repositori `pustaka-klasik-terbuka` di GitHub.
5. Klik **Add file → Upload files**.
6. Seret file dan folder yang sudah dipilih ke halaman GitHub.
7. Tulis commit message persis:

   `Tambah Hadis 1 Al-Arba'in an-Nawawiyah`

8. Klik **Commit changes**.
9. Tunggu sebentar, lalu periksa hasilnya di:

   <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-hadis-01.html>

10. Buka juga beranda situs. Kartu *Al-Arba‘in an-Nawawiyah* seharusnya berstatus **“Hadis 1 dapat dibaca”** dan mempunyai tombol **“Baca Hadis 1”**. Bila tampilan lama masih muncul, muat ulang halamannya.

## Cara memeriksa halaman Hadis 1

- Teks Arab tampil besar, berharakat, dan terbaca dari kanan ke kiri.
- Tombol **Arab + Indonesia / Indonesia saja / Arab saja** bekerja.
- Tombol **A−** dan **A+** mengubah ukuran huruf Arab.
- Tombol salin teks Arab dan salin terjemahan bekerja.
- Mode gelap dapat dinyalakan.
- Tombol **Tandai selesai** berubah setelah diklik dan tetap tersimpan setelah halaman dimuat ulang.

## Catatan folder bersarang lama

Folder `Pustaka-Klasik-Terbuka-Pelajaran-01-Apology/` yang sempat terunggah pada Pelajaran 01 tidak mengganggu situs utama. Folder itu boleh dibersihkan nanti setelah kita belajar cara menghapus folder di GitHub dengan aman; tidak perlu diburu-buru sekarang.

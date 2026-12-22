# Paket Syarah Mendalam Hadis 1–14 — *Al-Arba‘in an-Nawawiyah*

## Isi paket

Paket ini memperdalam penjelasan **Hadis 1–14** menjadi syarah yang lebih lengkap dan mengganti nama panel **“Penjelasan”** menjadi **“Syarah”** agar pembaca mudah menemukannya.

Struktur syarah setiap hadis:

1. **Makna global** — gambaran besar hadis dalam bahasa sederhana;
2. **Syarah per frasa** — penjelasan potongan Arabnya satu demi satu;
3. **Faedah dan pelajaran** — hikmah utama hadis;
4. **Penerapan untuk pelajar muda** — contoh nyata dalam kehidupan sehari-hari dan dunia digital;
5. **Kesalahpahaman yang perlu diluruskan** — batasan agar hadis tidak disalahpahami;
6. **Rujukan syarah** — kitab syarah klasik yang dijadikan rujukan makna.

Panjang syarah setiap hadis sekurang-kurangnya **650 kata**. Validator sekarang memeriksa kelengkapan struktur syarah dan panjang minimum itu, sehingga pola yang sama wajib dipakai untuk Hadis 15 dan seterusnya.

Paket ZIP yang menyertai dokumen ini bersifat **kumulatif**: ia memuat seluruh berkas Hadis 1–14, katalog dan metadata terbaru, generator dan validator yang diperbarui, serta panduan paket sebelumnya. Paket ini dapat diunggah menggantikan paket-paket sebelumnya bila paket sebelumnya belum sempat diunggah.

## Catatan sumber dan audit hak

- Syarah di halaman hadis adalah **tulisan baru proyek** dalam bahasa Indonesia.
- Rujukan makna utamanya adalah syarah klasik, terutama *Jami‘ al-‘Ulum wa al-Hikam* karya Ibnu Rajab al-Hanbali, ditambah *Fath al-Bari* karya Ibnu Hajar dan *Syarh Shahih Muslim* karya Imam an-Nawawi pada hadis yang relevan.
- Syarah modern berhak cipta tidak disalin dan tidak diterjemahkan; Maktabah Syamilah tetap hanya rujukan pembandingan teks dan penemuan sumber.
- Label kualitas: **Hadis 1 draf awal disunting Ren; Hadis 2–14 dan syarah mendalam Hadis 1–14 adalah draf AI yang disunting Muse, belum ditinjau ahli hadis independen.**
- Lisensi: **Lisensi terjemahan dan penjelasan menunggu keputusan proyek.**

## Pola untuk hadis berikutnya

Mulai Hadis 15, setiap hadis baru wajib mempunyai syarah dengan struktur yang sama:

- makna global;
- syarah per frasa dengan frasa Arab persis dari teks utama;
- sekurang-kurangnya tiga faedah;
- penerapan untuk pelajar muda;
- kesalahpahaman yang perlu diluruskan;
- rujukan syarah;
- panjang syarah sekurang-kurangnya 650 kata.

Validator akan menggagalkan paket bila struktur atau panjang minimum itu tidak terpenuhi.

## Cara mengunggah dari FreeBSD/XFCE

1. Unduh ZIP paket syarah Hadis 1–14.
2. Buka pengelola berkas Thunar, klik kanan ZIP, lalu ekstrak ke folder baru.
3. Masuk ke folder hasil ekstrak dan pilih **isi folder** dengan `Ctrl+A`, bukan folder luarnya.
4. Buka repositori <https://github.com/rino212/pustaka-klasik-terbuka>.
5. Klik **Add file → Upload files**, lalu seret isi folder hasil ekstrak ke kotak unggah.
6. Tulis pesan commit: `Tambah syarah mendalam Hadis 1-14 Al-Arba'in an-Nawawiyah`.
7. Klik **Commit changes**.
8. Periksa tab **Actions**: workflow validasi isi dan penerbitan GitHub Pages harus hijau.
9. Setelah selesai, periksa daftar isi dan beberapa halaman hadis, misalnya:
   - <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-nawawiyah.html>
   - <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-hadis-01.html>
   - <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-hadis-14.html>
10. Buka panel **Syarah** dan periksa makna global, syarah per frasa, faedah, penerapan, kesalahpahaman, rujukan, mode bahasa, mode gelap, dan tampilan ponsel.

Paket ini tidak memuat folder `.github`, kata sandi, token, atau berkas rahasia apa pun.

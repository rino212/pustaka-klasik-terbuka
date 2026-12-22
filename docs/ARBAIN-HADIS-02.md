# Paket Hadis 2 — *Al-Arba‘in an-Nawawiyah*

## Isi paket

Paket ini menambahkan **Hadis 2 — Islam, Iman, dan Ihsan** dan merapikan navigasi *Al-Arba‘in an-Nawawiyah*:

- halaman Hadis 2: `baca/arbain-hadis-02.html`;
- halaman daftar isi: `baca/arbain-nawawiyah.html`;
- tautan Hadis 1 → Hadis 2 dan Hadis 2 → Hadis 1;
- ikon daftar isi pada halaman hadis kini menuju daftar isi Arba‘in;
- katalog menaut ke daftar isi Arba‘in dan berstatus “Hadis 1–2 dapat dibaca”;
- generator mendukung daftar isi kitab hadis, navigasi hadis sebelumnya/berikutnya, dan takhrij berbentuk daftar sumber yang fleksibel;
- validator memeriksa kelengkapan hadis, frasa penjelasan yang persis terdapat dalam matn, sumber Syamilah, dan takhrij.

Hadis berikutnya pada daftar isi dan halaman Hadis 2 ditampilkan sebagai “Dalam penyiapan”. Tidak ada tautan ke halaman yang belum ada.

## Catatan sumber dan audit

- Perawi: Umar bin Khaththab radhiyallāhu ‘anhu.
- Matn: redaksi *Al-Arba‘in an-Nawawiyah* dengan kata *julūs* (“sedang duduk”) pada awal hadis, berharakat lengkap, disertai transliterasi dan terjemahan Indonesia baru.
- Rujukan pembandingan Maktabah Syamilah:
  - <https://shamela.ws/book/147927/6>
  - <https://shamela.ws/book/12836/14>
- Perbedaan redaksi yang dicatat: edisi pertama yang dibandingkan tidak memuat kata *julūs*, memuat tambahan kata *lī* (“kepadaku”) sebelum sapaan kepada Umar, dan menulis bentuk tunggal pada kata tanda-tandanya. Perbedaan kecil itu dicatat dalam `source_audit.text_basis` pada JSON Hadis 2 dan tidak digabungkan diam-diam ke dalam teks utama.
- Takhrij: sahih. Riwayat Umar dengan redaksi ini diriwayatkan oleh Imam Muslim, *Shahih Muslim*, Kitab al-Iman, hadis no. 8 (nomor 1 di dalam bab). Al-Bukhari tidak meriwayatkan redaksi Umar ini dalam *Shahih*-nya. Peristiwa yang sama dari Abu Hurairah radhiyallāhu ‘anhu terdapat dalam *Shahih al-Bukhari* no. 50 dan *Shahih Muslim* no. 9 dengan susunan dan redaksi berbeda; riwayat itu dicatat sebagai pembanding dan tidak digabungkan ke dalam matn.
- Penjelasan tanda-tanda Kiamat menyampaikan perbedaan pendapat ulama dan tidak memastikan peristiwa tertentu sebagai tanda Kiamat.
- Judul “Islam, Iman, dan Ihsan” adalah judul editorial proyek, bukan judul dari Imam an-Nawawi.
- Label kualitas: **Draf AI yang disunting Muse, belum ditinjau ahli hadis independen.**
- Lisensi: **Lisensi terjemahan dan penjelasan menunggu keputusan proyek.**

## Buku catatan kemajuan Arba‘in

| Nomor | Judul editorial | Status sumber | Status takhrij | Berkas utama | Validasi | Perlu ditinjau |
|---|---|---|---|---|---|---|
| 1 | Amal Bergantung pada Niat | Sudah terbit sebelumnya | Sudah terbit sebelumnya | `content/khazanah-islam/hadith/arbain-hadis-01.json` | Divalidasi ulang dalam paket ini | Tinjauan ahli hadis independen |
| 2 | Islam, Iman, dan Ihsan | Dua edisi Syamilah dibandingkan; perbedaan kecil dicatat | Shahih Muslim no. 8; riwayat pembanding Abu Hurairah dicatat terpisah | `content/khazanah-islam/hadith/arbain-hadis-02.json` | Generator, validator, dan `build --check` dijalankan sebelum paket diserahkan | Tinjauan ahli hadis independen; keputusan lisensi |

Langkah berikutnya setelah pola Hadis 2 diterima: Hadis 3–5 dalam satu paket, dengan standar yang sama.

## Cara mengunggah dari FreeBSD/XFCE

1. Unduh ZIP paket Hadis 2.
2. Buka pengelola berkas Thunar, klik kanan ZIP, lalu pilih **Extract Here** atau ekstrak ke folder baru.
3. Masuk ke folder hasil ekstrak. Pilih **isi folder** dengan `Ctrl+A`, bukan folder luarnya.
4. Buka repositori <https://github.com/rino212/pustaka-klasik-terbuka>.
5. Klik **Add file → Upload files**.
6. Seret isi folder hasil ekstrak ke kotak unggah GitHub. Bila menyeret banyak berkas terasa sulit, unggah tetap dapat dilakukan dari kotak yang sama dengan memilih berkas dan folder isi paket.
7. Tulis pesan commit: `Tambah Hadis 2 Al-Arba'in an-Nawawiyah`.
8. Klik **Commit changes**.
9. Periksa tab **Actions**: workflow validasi isi dan penerbitan GitHub Pages harus hijau.
10. Setelah Actions selesai, buka:
    - <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-nawawiyah.html>
    - <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-hadis-02.html>
11. Periksa teks Arab, mode Arab + Indonesia / Indonesia saja / Arab saja, panel ikon, mode gelap, dan tampilan ponsel.

Paket ini tidak memuat folder `.github`, kata sandi, token, atau berkas rahasia apa pun.

# Paket Hadis 3–5 — *Al-Arba‘in an-Nawawiyah*

## Isi paket

Paket ini menambahkan tiga hadis dan memperbarui navigasi *Al-Arba‘in an-Nawawiyah* menjadi Hadis 1–5:

- **Hadis 3 — Islam Dibangun di atas Lima Perkara**, dari Abdullah bin Umar bin Khaththab radhiyallāhu ‘anhumā;
- **Hadis 4 — Penciptaan Manusia dan Ketetapan Allah**, dari Abdullah bin Mas‘ud radhiyallāhu ‘anhu;
- **Hadis 5 — Amal yang Tidak Sesuai Tuntunan Ditolak**, dari Aisyah radhiyallāhu ‘anhā;
- daftar isi Arba‘in memuat Hadis 1–5 dan menandai Hadis 6 sebagai “Dalam penyiapan”;
- katalog dan metadata kitab berstatus “Hadis 1–5 dapat dibaca”.

Paket ZIP yang menyertai dokumen ini bersifat **kumulatif**: ia juga memuat berkas Hadis 2 dan perbaikan generator/validator dari paket sebelumnya. Karena itu paket ini dapat diunggah baik sesudah paket Hadis 2 maupun menggantikannya bila paket Hadis 2 belum sempat diunggah. Berkas yang sama akan ditimpa dengan isi yang sama atau lebih baru.

## Catatan sumber dan audit

### Hadis 3

- Rujukan pembandingan:
  - <https://shamela.ws/book/147927/7>
  - <https://shamela.ws/book/4268/138>
- Perbedaan redaksi yang dicatat: sebagian cetakan Arba‘in menulis “Muhammad adalah utusan Allah” tanpa kata “hamba-Nya”. Teks utama memakai “hamba dan utusan-Nya”.
- Takhrij: sahih, muttafaq ‘alaih. *Shahih al-Bukhari*, Kitab al-Iman, no. 8; *Shahih Muslim*, Kitab al-Iman, no. 16. Sebagian riwayat Muslim mempunyai redaksi pembuka berbeda dan dicatat terpisah, tidak digabungkan ke matn.

### Hadis 4

- Rujukan pembandingan:
  - <https://shamela.ws/book/147927/8>
  - <https://shamela.ws/book/12836/19>
- Perbedaan redaksi yang dicatat: sebagian redaksi tidak menyebut kata *nuthfah*, sebagian menyebut Allah mengutus malaikat secara eksplisit, urutan rezeki/ajal/amal dapat berbeda, dan bentuk sumpahnya dapat berbeda. Teks utama mengikuti redaksi Arba‘in yang memuat *nuthfah* dan urutan rezeki, ajal, lalu amal.
- Takhrij: sahih, muttafaq ‘alaih. *Shahih al-Bukhari*, Kitab Bad’ al-Khalq, bab penyebutan para malaikat, no. 3208, dan tempat lain antara lain no. 3332, 6594, dan 7454; *Shahih Muslim*, Kitab al-Qadar, no. 2643.
- Penjelasan tahap penciptaan tidak memaksakan hadis menjadi uraian embriologi modern dan tidak mempertentangkannya secara tergesa-gesa dengan kedokteran.

### Hadis 5

- Rujukan pembandingan:
  - <https://shamela.ws/book/147927/9>
  - <https://shamela.ws/book/12836/21>
- Kedua edisi memuat redaksi utama dan riwayat Muslim yang lain: “Siapa yang mengerjakan suatu amal yang tidak berdasarkan urusan kami, maka ia tertolak.”
- Takhrij: sahih, muttafaq ‘alaih. *Shahih al-Bukhari*, Kitab ash-Shulh, no. 2697; *Shahih Muslim*, Kitab al-Aqdhiyah, no. 1718, dengan dua redaksi yang ditandai nomor 17 dan 18 di dalam bab.
- Penjelasan membedakan ibadah yang dibuat-buat dari sarana baru dan urusan dunia, serta mengingatkan agar perbedaan ijtihad ulama tidak buru-buru dicap tertolak.

Judul-judul hadis di atas adalah judul editorial proyek, bukan judul dari Imam an-Nawawi.

- Label kualitas setiap hadis: **Draf AI yang disunting Muse, belum ditinjau ahli hadis independen.**
- Lisensi: **Lisensi terjemahan dan penjelasan menunggu keputusan proyek.**

## Buku catatan kemajuan Arba‘in

| Nomor | Judul editorial | Status sumber | Status takhrij | Berkas utama | Validasi | Perlu ditinjau |
|---|---|---|---|---|---|---|
| 1 | Amal Bergantung pada Niat | Sudah terbit sebelumnya | Sudah terbit sebelumnya | `content/khazanah-islam/hadith/arbain-hadis-01.json` | Divalidasi ulang | Tinjauan ahli hadis independen |
| 2 | Islam, Iman, dan Ihsan | Dua edisi Syamilah dibandingkan | Shahih Muslim no. 8 | `content/khazanah-islam/hadith/arbain-hadis-02.json` | Generator, validator, `build --check` | Tinjauan ahli; lisensi |
| 3 | Islam Dibangun di atas Lima Perkara | Dua rujukan Syamilah dibandingkan; varian “hamba-Nya” dicatat | Bukhari no. 8; Muslim no. 16 | `content/khazanah-islam/hadith/arbain-hadis-03.json` | Generator, validator, `build --check` | Tinjauan ahli; lisensi |
| 4 | Penciptaan Manusia dan Ketetapan Allah | Dua edisi Syamilah dibandingkan; varian redaksi dicatat | Bukhari no. 3208 dan tempat lain; Muslim no. 2643 | `content/khazanah-islam/hadith/arbain-hadis-04.json` | Generator, validator, `build --check` | Tinjauan ahli; lisensi |
| 5 | Amal yang Tidak Sesuai Tuntunan Ditolak | Dua edisi Syamilah dibandingkan | Bukhari no. 2697; Muslim no. 1718 | `content/khazanah-islam/hadith/arbain-hadis-05.json` | Generator, validator, `build --check` | Tinjauan ahli; lisensi |

Langkah berikutnya setelah paket ini diterima: Hadis 6–8 dengan standar yang sama.

## Cara mengunggah dari FreeBSD/XFCE

1. Unduh ZIP paket Hadis 3–5.
2. Buka pengelola berkas Thunar, klik kanan ZIP, lalu ekstrak ke folder baru.
3. Masuk ke folder hasil ekstrak dan pilih **isi folder** dengan `Ctrl+A`, bukan folder luarnya.
4. Buka repositori <https://github.com/rino212/pustaka-klasik-terbuka>.
5. Klik **Add file → Upload files**, lalu seret isi folder hasil ekstrak ke kotak unggah.
6. Tulis pesan commit: `Tambah Hadis 3-5 Al-Arba'in an-Nawawiyah`.
7. Klik **Commit changes**.
8. Periksa tab **Actions**: workflow validasi isi dan penerbitan GitHub Pages harus hijau.
9. Setelah selesai, periksa:
   - <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-nawawiyah.html>
   - <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-hadis-03.html>
   - <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-hadis-04.html>
   - <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-hadis-05.html>
10. Periksa teks Arab, tiga mode bahasa, panel ikon, mode gelap, navigasi sebelumnya/berikutnya, dan tampilan ponsel.

Paket ini tidak memuat folder `.github`, kata sandi, token, atau berkas rahasia apa pun.

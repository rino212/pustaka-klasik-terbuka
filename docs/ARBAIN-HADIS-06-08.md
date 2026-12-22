# Paket Hadis 6–8 — *Al-Arba‘in an-Nawawiyah*

## Isi paket

Paket ini menambahkan tiga hadis dan memperbarui navigasi *Al-Arba‘in an-Nawawiyah* menjadi Hadis 1–8:

- **Hadis 6 — Menjauhi Perkara yang Meragukan**, dari Nu‘man bin Basyir radhiyallāhu ‘anhumā;
- **Hadis 7 — Agama Adalah Nasihat yang Tulus**, dari Tamim bin Aus ad-Dari radhiyallāhu ‘anhu;
- **Hadis 8 — Kehormatan Darah dan Harta Seorang Muslim**, dari Abdullah bin Umar radhiyallāhu ‘anhumā;
- daftar isi Arba‘in memuat Hadis 1–8 dan menandai Hadis 9 sebagai “Dalam penyiapan”;
- katalog dan metadata kitab berstatus “Hadis 1–8 dapat dibaca”.

Paket ZIP yang menyertai dokumen ini bersifat **kumulatif**: ia juga memuat berkas Hadis 2–5 dan perbaikan generator/validator dari paket sebelumnya. Karena itu paket ini dapat diunggah sesudah paket sebelumnya maupun menggantikannya bila paket sebelumnya belum sempat diunggah.

## Catatan sumber dan audit

### Hadis 6

- Rujukan pembandingan:
  - <https://shamela.ws/book/147927/10>
  - <https://shamela.ws/book/10443/195>
- Perbedaan redaksi yang dicatat: sebagian edisi tidak memuat kata “perkara-perkara” sebelum “yang meragukan” dan tidak memuat kata “sungguh” sebelum “ia telah menjaga”. Teks utama memakai redaksi Arba‘in yang memuat keduanya.
- Takhrij: sahih, muttafaq ‘alaih. *Shahih al-Bukhari*, Kitab al-Iman, no. 52, dan Kitab al-Buyu‘; *Shahih Muslim*, Kitab al-Musaqah, no. 1599.
- Penjelasan membedakan kehati-hatian dari waswas: bila hukum sudah jelas dari guru tepercaya, keraguan tanpa dasar tidak perlu dipelihara.

### Hadis 7

- Rujukan pembandingan:
  - <https://shamela.ws/book/147927/11>
  - <https://shamela.ws/book/949/188>
- Perbedaan redaksi yang dicatat: sebagian riwayat di luar *Shahih Muslim* menambahkan pengulangan “agama adalah nasihat” tiga kali dan sapaan “wahai Rasulullah”. Tambahan itu tidak dimasukkan ke teks utama.
- Takhrij: sahih, diriwayatkan Muslim, Kitab al-Iman, no. 55. Al-Bukhari menyebut hadis ini sebagai judul bab secara mu‘allaq, tetapi tidak meriwayatkannya dengan sanad tersambung dalam *Shahih*-nya.
- Penjelasan nasihat kepada pemimpin menegaskan penyampaian kebenaran dengan ilmu dan adab, tanpa membenarkan kekacauan dan kekerasan.

### Hadis 8

- Rujukan pembandingan:
  - <https://shamela.ws/book/147927/12>
  - <https://shamela.ws/book/949/200>
- Perbedaan redaksi yang dicatat: frasa “kecuali dengan hak Islam” terdapat dalam redaksi al-Bukhari dan tidak terdapat dalam redaksi Muslim.
- Takhrij: sahih, muttafaq ‘alaih. *Shahih al-Bukhari*, Kitab al-Iman, no. 25; *Shahih Muslim*, Kitab al-Iman, no. 22.
- Penjelasan hadis ini ditulis dengan konteks dan batasan yang jelas: hadis ini bukan izin bagi perorangan atau kelompok untuk melakukan kekerasan, memaksa keyakinan, menyerang warga sipil, atau main hakim sendiri. Pembahasan fikih peperangan mempunyai syarat, kewenangan, dan batasan yang luas. Inti perlindungan darah dan harta serta penyerahan perhitungan batin kepada Allah ditegaskan.

Judul-judul hadis di atas adalah judul editorial proyek, bukan judul dari Imam an-Nawawi.

- Label kualitas setiap hadis: **Draf AI yang disunting Muse, belum ditinjau ahli hadis independen.**
- Lisensi: **Lisensi terjemahan dan penjelasan menunggu keputusan proyek.**

## Buku catatan kemajuan Arba‘in

| Nomor | Judul editorial | Status takhrij | Berkas utama | Validasi | Perlu ditinjau |
|---|---|---|---|---|---|
| 1 | Amal Bergantung pada Niat | Sudah terbit sebelumnya | `content/khazanah-islam/hadith/arbain-hadis-01.json` | Divalidasi ulang | Tinjauan ahli hadis independen |
| 2 | Islam, Iman, dan Ihsan | Shahih Muslim no. 8 | `content/khazanah-islam/hadith/arbain-hadis-02.json` | Generator, validator, `build --check` | Tinjauan ahli; lisensi |
| 3 | Islam Dibangun di atas Lima Perkara | Bukhari no. 8; Muslim no. 16 | `content/khazanah-islam/hadith/arbain-hadis-03.json` | Generator, validator, `build --check` | Tinjauan ahli; lisensi |
| 4 | Penciptaan Manusia dan Ketetapan Allah | Bukhari no. 3208 dan tempat lain; Muslim no. 2643 | `content/khazanah-islam/hadith/arbain-hadis-04.json` | Generator, validator, `build --check` | Tinjauan ahli; lisensi |
| 5 | Amal yang Tidak Sesuai Tuntunan Ditolak | Bukhari no. 2697; Muslim no. 1718 | `content/khazanah-islam/hadith/arbain-hadis-05.json` | Generator, validator, `build --check` | Tinjauan ahli; lisensi |
| 6 | Menjauhi Perkara yang Meragukan | Bukhari no. 52; Muslim no. 1599 | `content/khazanah-islam/hadith/arbain-hadis-06.json` | Generator, validator, `build --check` | Tinjauan ahli; lisensi |
| 7 | Agama Adalah Nasihat yang Tulus | Muslim no. 55; Bukhari mu‘allaq dalam judul bab | `content/khazanah-islam/hadith/arbain-hadis-07.json` | Generator, validator, `build --check` | Tinjauan ahli; lisensi |
| 8 | Kehormatan Darah dan Harta Seorang Muslim | Bukhari no. 25; Muslim no. 22 | `content/khazanah-islam/hadith/arbain-hadis-08.json` | Generator, validator, `build --check` | Tinjauan ahli; lisensi |

Langkah berikutnya setelah paket ini diterima: Hadis 9–11 dengan standar yang sama.

## Cara mengunggah dari FreeBSD/XFCE

1. Unduh ZIP paket Hadis 6–8.
2. Buka pengelola berkas Thunar, klik kanan ZIP, lalu ekstrak ke folder baru.
3. Masuk ke folder hasil ekstrak dan pilih **isi folder** dengan `Ctrl+A`, bukan folder luarnya.
4. Buka repositori <https://github.com/rino212/pustaka-klasik-terbuka>.
5. Klik **Add file → Upload files**, lalu seret isi folder hasil ekstrak ke kotak unggah.
6. Tulis pesan commit: `Tambah Hadis 6-8 Al-Arba'in an-Nawawiyah`.
7. Klik **Commit changes**.
8. Periksa tab **Actions**: workflow validasi isi dan penerbitan GitHub Pages harus hijau.
9. Setelah selesai, periksa:
   - <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-nawawiyah.html>
   - <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-hadis-06.html>
   - <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-hadis-07.html>
   - <https://rino212.github.io/pustaka-klasik-terbuka/baca/arbain-hadis-08.html>
10. Periksa teks Arab, tiga mode bahasa, panel ikon, mode gelap, navigasi sebelumnya/berikutnya, dan tampilan ponsel.

Paket ini tidak memuat folder `.github`, kata sandi, token, atau berkas rahasia apa pun.

# Pelajaran 18 — Kriton Bab 4–5 (Selesai) dan Hadis 21–30

Paket ini menyelesaikan *Kriton* Plato dan melanjutkan *Al-Arba‘in an-Nawawiyah* sampai Hadis 30.

## Kriton

- Bab 4 “Bisa Pergi Kapan Saja, tapi Memilih Tinggal” — 16 paragraf CRI-4.01–CRI-4.16, dari paket siap gabung yang diaudit terhadap teks Benjamin Jowett, Project Gutenberg #1657.
- Bab 5 “Keadilan Dulu, Baru Hidup” — 17 paragraf CRI-5.01–CRI-5.17, penutup dialog sampai kalimat terakhir Sokrates. Buku ditandai selesai dalam lima bab editorial; navigasi Bab 5 menampilkan “Selesai — Akhir Kriton”.
- Inggris Jowett dipertahankan persis (pemecahan paragraf editorial dinyatakan terbuka; rujukan silang penerjemah dicatat tidak diterjemahkan sebagai ucapan tokoh). Terjemahan Indonesia lengkap dengan pengantar, glosarium, catatan penerjemah, refleksi, dan kolofon di balik ikon panel.
- Label kualitas: draf terjemahan AI disunting Ren, belum melalui editor manusia independen. Lisensi terjemahan menunggu keputusan proyek.

## Al-Arba‘in Hadis 21–30

Sepuluh hadis baru dengan syarah mendalam (panel “Syarah”, minimum 650 kata): istiqamah (21), perintah dan larangan (22), bersuci separuh iman (23), hadis qudsi kezaliman (24), sedekah terbuka bagi semua (25), persendian bersedekah (26), kebaikan akhlak mulia (27), wasiat takwa dan sunah (28), pintu kebaikan dan lisan (29), batas-batas Allah (30).

Audit: matn Arab dibandingkan dengan Maktabah Syamilah buku 147927 halaman 25–34; varian dan perbedaan penomoran dicatat, tidak digabungkan diam-diam. Derajat dicatat jujur, termasuk perselisihan jalur Wabishah (27), penilaian hasan sahih at-Tirmidzi (28–29), dan perselisihan hasan/lemah Hadis 30 karena jalur Makhul. Koreksi audit: catatan penomoran Hadis 26 diluruskan, takhrij Hadis 27 dilengkapi at-Tirmidzi no. 2389, Hadis 28 dilengkapi Ibnu Majah no. 42, transliterasi Hadis 25 dan 29 dibetulkan.

Label kualitas: Hadis 1 draf awal disunting Ren; Hadis 2–30 dan syarah mendalam Hadis 1–30 adalah draf AI yang disunting Muse, belum ditinjau ahli hadis independen.

## Teknis

- Katalog: *Pembelaan Sokrates* selesai Bab 1–10, *Kriton* selesai Bab 1–5, Al-Arba‘in Hadis 1–30.
- Generator kini memberi penanda versi hash katalog pada `assets/app.js?v=…` di beranda agar label katalog tidak tertahan cache lama; validator mengabaikan query saat memeriksa tautan relatif.
- Pemeriksaan: `node tools/build.mjs`, `node tools/validate.mjs`, dan `node tools/build.mjs --check` lulus, termasuk simulasi overlay delta ke basis main sebelumnya.

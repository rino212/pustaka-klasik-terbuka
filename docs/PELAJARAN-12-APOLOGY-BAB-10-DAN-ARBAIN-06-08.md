# Pelajaran 12 — Bab 10 Terakhir *Pembelaan Sokrates* dan Hadis 6–8 *Al-Arba‘in*

Paket gabungan ini menyelesaikan *Pembelaan Sokrates* dan menambahkan Hadis 6–8 *Al-Arba‘in an-Nawawiyah*. Paket bersifat kumulatif relatif basis Bab 1–5/Hadis 1–2: ia juga membawa Bab 6–9 dan Hadis 3–5, sehingga aman diunggah ulang baik paket-paket sebelumnya sudah terunggah maupun belum. Katalog akhir: **Bab 1–10 selesai dapat dibaca / Hadis 1–8 dapat dibaca**.

## Bab 10 — Saat Keberangkatan Telah Tiba

- 29 paragraf baca, APO-10.01–APO-10.29, dari tujuh paragraf panjang terakhir Jowett/Project Gutenberg #1656 yang dipecah editorial pada batas kalimat/klausa tanpa pengurangan teks.
- Mulai tepat sesudah Bab 9: “Not much time will be gained, O Athenians…”
- Berakhir pada kalimat terakhir *Apology*: “Which is better God only knows.”
- Isi: nama buruk Athena, nubuat penuduh-penuduh berikutnya, kebisuan suara ilahi, kematian sebagai tidur tanpa mimpi atau perjalanan jiwa, hakim sejati dan penyair besar di dunia bawah, permintaan menegur anak-anak Sokrates, dan perpisahan.
- Dengan bab ini buku selesai dalam sepuluh bab editorial proyek. Label kualitas tetap: draf terjemahan AI disunting Ren, belum editor manusia independen; lisensi menunggu keputusan proyek.

## Audit Hadis 6–8

- **Hadis 6 — Menjauhi Perkara yang Meragukan** (Nu‘man bin Basyir): sahih muttafaq ‘alaih, Bukhari Kitab al-Iman no. 52, Muslim Kitab al-Musaqah no. 1599. Varian edisi tanpa kata “perkara-perkara” dan tanpa “sungguh” dicatat.
- **Hadis 7 — Agama Adalah Nasihat yang Tulus** (Tamim ad-Dari): sahih riwayat Muslim Kitab al-Iman no. 55. Bukhari hanya menyebutnya dalam judul bab secara mu‘allaq; tidak diklaim muttafaq ‘alaih.
- **Hadis 8 — Kehormatan Darah dan Harta Seorang Muslim** (Ibn Umar): sahih muttafaq ‘alaih, Bukhari Kitab al-Iman no. 25, Muslim Kitab al-Iman no. 22. Frasa “kecuali dengan hak Islam” ada pada redaksi Bukhari, tidak pada redaksi Muslim. Penjelasan memberi konteks dan batasan agar hadis tidak dipakai membenarkan kekerasan perorangan, pemaksaan keyakinan, atau main hakim sendiri; inti perlindungan darah/harta dan hisab kepada Allah ditegaskan.
- Arab berharakat, transliterasi, terjemahan, penjelasan, takhrij, label kualitas, dan lisensi diperiksa; koreksi hanya transliterasi kecil. Catatan lengkap ada di `docs/ARBAIN-HADIS-06-08.md`.

## Cara mengunggah

1. Ekstrak ZIP, masuk ke folder hasil ekstrak, pilih **isi folder** (`Ctrl+A`), bukan folder luarnya.
2. Di repositori `rino212/pustaka-klasik-terbuka`, pilih **Add file → Upload files**, seret isi folder itu.
3. Tulis commit persis:

   `Selesaikan Pembelaan Sokrates dan tambah Hadis 6-8 Al-Arba'in`

4. Klik **Commit changes**. Workflow **Validasi isi** dan **Terbitkan GitHub Pages** seharusnya hijau.
5. Periksa katalog, daftar isi Sokrates Bab 1–10, Bab 10, daftar isi Arba‘in Hadis 1–8, dan Hadis 6–8.

Generator (`tools/build.mjs`), validator (`tools/validate.mjs`), dan `build --check` sudah dijalankan dan lulus sebelum paket dibuat. Paket tidak memuat kata sandi, token, atau berkas rahasia.

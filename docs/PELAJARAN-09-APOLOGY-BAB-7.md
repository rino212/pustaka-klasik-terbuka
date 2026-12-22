# Pelajaran 09 — Bab 7 Pembelaan Sokrates

Paket ini menambahkan **Bab 7 editorial *Pembelaan Sokrates*: “Tanpa Murid
Tetap, Saksi yang Membela”** — 18 paragraf baca (APO-7.01–APO-7.18) dari teks
Benjamin Jowett, Project Gutenberg #1656, tepat melanjutkan akhir Bab 6
(“...never have I yielded any base compliance to those who are slanderously
termed my disciples, or to any other.”).

Bab 7 mulai dengan “Not that I have any regular disciples.” Isinya: Sokrates
tidak mempunyai murid tetap dan tidak bercakap-cakap hanya dengan orang yang
membayar; siapa pun, muda atau tua, kaya atau miskin, boleh bertanya, menjawab,
dan mendengarkan. Ia tidak pernah mengaku mengajar apa pun, dan siapa yang
mengaku mendengar sesuatu secara pribadi darinya berbohong. Orang senang
bercakap-cakap dengannya karena terhibur mendengar orang yang berpura-pura
bijak diperiksa silang — tugas yang dibebankan kepadanya oleh dewa. Lalu ia
menantang tuduhan merusak pemuda: para pemuda yang konon dirusak atau kerabat
mereka seharusnya tampil sebagai saksi penuduh. Yang hadir di pengadilan —
termasuk Kriton, Lysanias, Adeimantos, dan Plato — justru siap bersaksi
membelanya. Bab ini berakhir dengan “...and that Meletus is a liar.”

Bab 8 berikutnya akan mulai tepat sesudahnya dengan “Well, Athenians, this and
the like of this is all the defence which I have to offer.” — penutup pembelaan
dan penolakan Sokrates memohon belas kasihan dengan membawa anak-anaknya ke
pengadilan. Bagian itu **tidak** termasuk dalam paket ini.

Catatan jujur tentang paragraf: bagian ini dalam teks Jowett terdiri dari dua
paragraf panjang. Agar nyaman dibaca, keduanya dipecah secara editorial pada
batas kalimat atau klausa menjadi 18 paragraf baca, tanpa membuang atau
menambah kalimat sumber. Pemecahan ini dinyatakan terbuka di pengantar,
catatan penerjemah, dan kolofon Bab 7.

Label kualitas tetap sama seperti bab sebelumnya: **draf terjemahan AI
disunting Ren, belum melalui editor manusia independen; lisensi terjemahan
menunggu keputusan proyek.**

Paket ini juga membetulkan ejaan **Anytus → Anytos** pada sisi Indonesia Bab 5:
3 kemunculan (APO-5.04, APO-5.05, APO-5.12) di
`content/klasik-dunia/chapters/apology-bab-05.json` dan halaman hasil
generatornya `baca/apology-bab-5.html`. Teks Inggris sumber tetap menulis
*Anytus* sesuai Jowett, dan Bab 4 sudah benar memakai Anytos di sisi Indonesia
sehingga tidak diubah.

## Isi paket

Hanya file yang baru atau berubah relatif basis Bab 1–6 Sokrates + Hadis 1–2
Al-Arba‘in:

- `content/klasik-dunia/chapters/apology-bab-07.json` — isi Bab 7 (sumber kebenaran)
- `content/klasik-dunia/apology-plato/bab-07.json` — penunjuk ke file di atas
- `content/klasik-dunia/chapters/apology-bab-05.json` — perbaikan Anytos sisi Indonesia
- `content/klasik-dunia/books/apology-plato.json` — metadata buku: Bab 1–7
- `content/catalog.json` — katalog: Sokrates “Bab 1–7 dapat dibaca”, Arba‘in tetap “Hadis 1–2 dapat dibaca”
- `baca/apology-bab-7.html` — halaman baca Bab 7 (hasil generator)
- `baca/apology.html` — daftar isi Bab 1–7 (hasil generator)
- `baca/apology-bab-6.html` — navigasi “Bab 7 →” di akhir Bab 6 (hasil generator)
- `baca/apology-bab-5.html` — perbaikan Anytos sisi Indonesia (hasil generator)
- `assets/app.js` dan `data/books.json` — data katalog hasil generator
- `README.md` dan `docs/ROADMAP.md` — status proyek diperbarui
- `docs/PELAJARAN-09-APOLOGY-BAB-7.md` — panduan ini

Halaman Bab 7 memakai tampilan baca “seperti buku” yang sama: teks mengalir
tanpa kartu/pill, pengantar–bahasa–glosarium–renungan–kolofon di balik bilah
ikon. Generator (`tools/build.mjs`), validator (`tools/validate.mjs`), dan
`node tools/build.mjs --check` sudah dijalankan dan lulus sebelum paket ini
dibuat.

## Peringatan urutan unggah dan konflik paket paralel

**Unggah paket Bab 6 (Pelajaran 08) lebih dulu.** Paket Bab 7 ini dibuat dari
basis katalog **Bab 1–6 / Hadis 1–2** dan mengandaikan Bab 6 sudah ada di repo
(navigasi Bab 6 → Bab 7, daftar isi Bab 1–7).

Paket ini juga dibuat dari basis Arba‘in **Hadis 1–2**. Bila paket Arba‘in
Hadis 3 atau sesudahnya sudah terunggah lebih dulu, `content/catalog.json`,
`README.md`, `docs/ROADMAP.md`, `assets/app.js`, dan `data/books.json` dalam
paket ini dapat menimpa status Arba‘in yang lebih baru. Dalam keadaan itu
**jangan unggah paket ini apa adanya**: katalog harus digabungkan dulu —
gabungkan status Sokrates Bab 1–7 dengan status Arba‘in terbaru, atau minta
paket Bab 7 dibuat ulang dari basis terbaru.

## Cara mengunggah (FreeBSD + XFCE)

1. Simpan ZIP paket ini, misalnya di folder `~/Downloads`.
2. Ekstrak ZIP-nya. Di Thunar (pengelola berkas XFCE), klik kanan berkas ZIP
   lalu pilih **Extract Here**; atau dari terminal:

   ```sh
   cd ~/Downloads
   unzip Pustaka-Klasik-Terbuka-Pelajaran-09-Apology-Bab-7.zip -d pelajaran-09
   ```

3. **Masuk ke dalam folder hasil ekstrak**, lalu pilih semua isinya (Ctrl+A di
   Thunar). Jangan mengunggah folder luarnya — isi folder harus mendarat di
   akar repositori, sehingga `content/`, `baca/`, dan seterusnya menimpa folder
   yang sama di repo.
4. Di repositori GitHub pilih **Add file → Upload files**, lalu seret isi folder
   itu dari Thunar ke halaman unggah. (Bila seret-lepas tidak bekerja, gunakan
   tautan “choose your files” dan pilih isi folder hasil ekstrak.)
5. Isi commit message persis:

   `Tambah Bab 7 Pembelaan Sokrates`

6. Klik **Commit changes**. Workflow **Validasi isi** dan **Terbitkan GitHub
   Pages** seharusnya berjalan dan hijau.

## Cara memeriksa hasil

Setelah beberapa saat, buka dan periksa:

- Bab 7: <https://rino212.github.io/pustaka-klasik-terbuka/baca/apology-bab-7.html>
- Daftar isi (seharusnya Bab 1–7 dapat dibaca):
  <https://rino212.github.io/pustaka-klasik-terbuka/baca/apology.html>
- Akhir Bab 6 (seharusnya ada tautan “Bab 7 →”):
  <https://rino212.github.io/pustaka-klasik-terbuka/baca/apology-bab-6.html>
- Bab 5 (sisi Indonesia seharusnya kini “Anytos”; sisi Inggris tetap “Anytus”):
  <https://rino212.github.io/pustaka-klasik-terbuka/baca/apology-bab-5.html>
- Beranda/katalog (kartu *Pembelaan Sokrates* berstatus “Bab 1–7 dapat dibaca”,
  kartu *Al-Arba‘in* tetap “Hadis 1–2 dapat dibaca”):
  <https://rino212.github.io/pustaka-klasik-terbuka/>

Di Bab 7 coba ikon pengantar, bahasa (Indonesia / Berdampingan / Inggris),
catatan (glosarium dan catatan penerjemah), renungan, dan kolofon sumber.

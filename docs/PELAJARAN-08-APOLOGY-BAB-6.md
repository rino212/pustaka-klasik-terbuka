# Pelajaran 08 — Bab 6 Pembelaan Sokrates

Paket ini menambahkan **Bab 6 editorial *Pembelaan Sokrates*: “Suara yang
Mencegah, Nyali yang Menolak”** — 20 paragraf baca (APO-6.01–APO-6.20) dari
teks Benjamin Jowett, Project Gutenberg #1656, tepat melanjutkan akhir Bab 5.

Isinya: mengapa Sokrates menasihati secara pribadi tetapi tidak tampil dalam
politik, tanda ilahi yang sejak kecil selalu melarang dan tidak pernah
memerintah, peringatan bahwa pejuang kebenaran di hadapan kerumunan sulit
bertahan hidup, bukti perbuatannya menentang pengadilan bersama para jenderal
Arginusae pada masa demokrasi, penolakannya terhadap perintah oligarki Tiga
Puluh untuk menjemput Leon dari Salamis, sampai penegasan bahwa ia tidak
pernah memberikan kepatuhan yang hina kepada siapa pun.

Catatan jujur tentang paragraf: bagian ini dalam teks Jowett terdiri dari tiga
paragraf panjang. Agar nyaman dibaca, ketiganya dipecah secara editorial pada
batas kalimat atau klausa menjadi 20 paragraf baca, tanpa membuang atau
menambah kalimat sumber. Pemecahan ini dinyatakan terbuka di pengantar,
catatan penerjemah, dan kolofon Bab 6. Tanda Sokrates disajikan mengikuti
kata-kata Jowett (*oracle or sign*, *divinity*) tanpa memastikan penjelasan
teologis tertentu; istilah *daimonion* hanya disebut dalam glosarium.

Label kualitas tetap sama seperti bab sebelumnya: **draf terjemahan AI
disunting Ren, belum melalui editor manusia independen; lisensi terjemahan
menunggu keputusan proyek.**

## Isi paket

Hanya file yang baru atau berubah relatif basis Bab 1–5 Sokrates + Hadis 1–2
Al-Arba‘in:

- `content/klasik-dunia/chapters/apology-bab-06.json` — isi Bab 6 (sumber kebenaran)
- `content/klasik-dunia/apology-plato/bab-06.json` — penunjuk ke file di atas
- `content/klasik-dunia/books/apology-plato.json` — metadata buku: Bab 1–6
- `content/catalog.json` — katalog: Sokrates “Bab 1–6 dapat dibaca”, Arba‘in tetap “Hadis 1–2 dapat dibaca”
- `baca/apology-bab-6.html` — halaman baca Bab 6 (hasil generator)
- `baca/apology.html` — daftar isi Bab 1–6 (hasil generator)
- `baca/apology-bab-5.html` — navigasi “Bab 6 →” di akhir Bab 5 (hasil generator)
- `assets/app.js` dan `data/books.json` — data katalog hasil generator
- `README.md` dan `docs/ROADMAP.md` — status proyek diperbarui
- `docs/PELAJARAN-08-APOLOGY-BAB-6.md` — panduan ini

Halaman Bab 6 memakai tampilan baca “seperti buku” yang sama: teks mengalir
tanpa kartu/pill, pengantar–bahasa–glosarium–renungan–kolofon di balik bilah
ikon. Generator (`tools/build.mjs`) dan validator (`tools/validate.mjs`) sudah
dijalankan dan lulus sebelum paket ini dibuat.

## Peringatan konflik paket paralel

Paket ini dibuat dari basis katalog **Bab 1–5 / Hadis 1–2**. Bila paket
Arba‘in Hadis 3–5 diunggah lebih dulu, `content/catalog.json`, `README.md`,
`docs/ROADMAP.md`, `assets/app.js`, dan `data/books.json` dalam paket ini
dapat menimpa status Arba‘in yang lebih baru. Dalam keadaan itu jangan unggah
paket ini apa adanya: gabungkan dulu status Sokrates Bab 1–6 dengan status
Arba‘in terbaru, atau minta paket Bab 6 dibuat ulang dari basis terbaru.

## Cara mengunggah

1. Ekstrak ZIP paket ini.
2. **Masuk ke dalam folder hasil ekstrak**, lalu pilih semua isinya (Ctrl+A).
   Jangan mengunggah folder luarnya — isi folder harus mendarat di akar
   repositori, sehingga `content/`, `baca/`, dan seterusnya menimpa folder yang
   sama di repo.
3. Di repositori GitHub pilih **Add file → Upload files**, lalu seret isi folder
   itu.
4. Isi commit message persis:

   `Tambah Bab 6 Pembelaan Sokrates`

5. Klik **Commit changes**. Workflow **Validasi isi** dan **Terbitkan GitHub
   Pages** seharusnya berjalan dan hijau.

## Cara memeriksa hasil

Setelah beberapa saat, buka dan periksa:

- Bab 6: <https://rino212.github.io/pustaka-klasik-terbuka/baca/apology-bab-6.html>
- Daftar isi (seharusnya Bab 1–6 dapat dibaca):
  <https://rino212.github.io/pustaka-klasik-terbuka/baca/apology.html>
- Akhir Bab 5 (seharusnya ada tautan “Bab 6 →”):
  <https://rino212.github.io/pustaka-klasik-terbuka/baca/apology-bab-5.html>
- Beranda/katalog (kartu *Pembelaan Sokrates* berstatus “Bab 1–6 dapat dibaca”,
  kartu *Al-Arba‘in* tetap “Hadis 1–2 dapat dibaca”):
  <https://rino212.github.io/pustaka-klasik-terbuka/>

Di Bab 6 coba ikon pengantar, bahasa (Indonesia / Berdampingan / Inggris),
catatan (glosarium dan catatan penerjemah), renungan, dan kolofon sumber.

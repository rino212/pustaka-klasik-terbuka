# Pelajaran 06 — Bab 4 Pembelaan Sokrates

Paket ini menambahkan **Bab 4 editorial *Pembelaan Sokrates*: “Takut Mati, atau
Pura-Pura Bijak?”** — 18 paragraf baca (APO-4.01–APO-4.18) dari teks Benjamin
Jowett, Project Gutenberg #1656, tepat melanjutkan akhir Bab 3.

Isinya: keberatan “tidak malukah engkau menjalani jalan hidup yang dapat
membawamu mati terlalu dini?”, contoh Akilles yang lebih takut kehinaan daripada
kematian, pos prajurit di Potidaia–Amfipolis–Delium yang tidak boleh
ditinggalkan, takut mati sebagai pura-pura bijak, penolakan Sokrates untuk
dibebaskan dengan syarat berhenti berfilsafat (“aku akan menaati dewa, bukan
kalian”), ajakan merawat perbaikan jiwa, sampai penutup: ia tidak akan mengubah
jalannya meski harus mati berkali-kali.

Catatan jujur tentang paragraf: bagian ini dalam teks Jowett hanya terdiri dari
tiga paragraf yang sangat panjang. Agar nyaman dibaca, ketiganya dipecah secara
editorial pada batas kalimat atau klausa menjadi 18 paragraf baca, tanpa
membuang atau menambah kalimat sumber. Pemecahan ini dinyatakan terbuka di
pengantar, catatan penerjemah, dan kolofon Bab 4.

Label kualitas tetap sama seperti bab sebelumnya: **draf terjemahan AI disunting
Ren, belum melalui editor manusia independen; lisensi terjemahan menunggu
keputusan proyek.**

## Isi paket

Hanya file yang baru atau berubah:

- `content/klasik-dunia/chapters/apology-bab-04.json` — isi Bab 4 (sumber kebenaran)
- `content/klasik-dunia/apology-plato/bab-04.json` — penunjuk ke file di atas
- `content/klasik-dunia/books/apology-plato.json` — metadata buku: Bab 1–4
- `content/catalog.json` — katalog: status “Bab 1–4 dapat dibaca”
- `baca/apology-bab-4.html` — halaman baca Bab 4 (hasil generator)
- `baca/apology.html` — daftar isi Bab 1–4 (hasil generator)
- `baca/apology-bab-3.html` — navigasi “Bab 4 →” di akhir Bab 3 (hasil generator)
- `assets/app.js` dan `data/books.json` — data katalog hasil generator
- `README.md` dan `docs/ROADMAP.md` — status proyek diperbarui
- `docs/PELAJARAN-06-APOLOGY-BAB-4.md` — panduan ini

Halaman Bab 4 memakai tampilan baca “seperti buku” yang sama: teks mengalir
tanpa kartu/pill, pengantar–bahasa–glosarium–renungan–kolofon di balik bilah
ikon. Generator (`tools/build.mjs`) dan validator (`tools/validate.mjs`) sudah
dijalankan dan lulus sebelum paket ini dibuat.

## Urutan penting: branch protection

Unggah paket ini **sebelum** mengaktifkan **“Include administrators”** pada
branch protection `main`, supaya unggahan langsung ke `main` masih bisa
dilakukan seperti pelajaran-pelajaran sebelumnya. Bila “Include administrators”
sudah aktif, unggah lewat **Pull Request**: buat branch baru, unggah file-file
ini ke branch itu, lalu buka Pull Request ke `main` dan setujui/merge sebagai
admin.

## Cara mengunggah

1. Ekstrak ZIP paket ini.
2. **Masuk ke dalam folder hasil ekstrak**, lalu pilih semua isinya (Ctrl+A).
   Jangan mengunggah folder luarnya — isi folder harus mendarat di akar
   repositori, sehingga `content/`, `baca/`, dan seterusnya menimpa folder yang
   sama di repo.
3. Di repositori GitHub pilih **Add file → Upload files**, lalu seret isi folder
   itu.
4. Isi commit message persis:

   `Tambah Bab 4 Pembelaan Sokrates`

5. Klik **Commit changes**. Workflow **Validasi isi** dan **Terbitkan GitHub
   Pages** seharusnya berjalan dan hijau.

## Cara memeriksa hasil

Setelah beberapa saat, buka dan periksa:

- Bab 4: <https://rino212.github.io/pustaka-klasik-terbuka/baca/apology-bab-4.html>
- Daftar isi (seharusnya Bab 1–4 dapat dibaca):
  <https://rino212.github.io/pustaka-klasik-terbuka/baca/apology.html>
- Akhir Bab 3 (seharusnya ada tautan “Bab 4 →”):
  <https://rino212.github.io/pustaka-klasik-terbuka/baca/apology-bab-3.html>
- Beranda/katalog (kartu *Pembelaan Sokrates* berstatus “Bab 1–4 dapat dibaca”):
  <https://rino212.github.io/pustaka-klasik-terbuka/>

Di Bab 4 coba ikon pengantar, bahasa (Indonesia / Berdampingan / Inggris),
catatan (glosarium dan catatan penerjemah), renungan, dan kolofon sumber.

# Pelajaran 20 — Phaidon Bab 3 dan Perbaikan Tampilan

Paket ini menambahkan Bab 3 *Phaidon* Plato sekaligus dua perbaikan tampilan
yang diminta Rino. Unggah langsung ke `main` dalam satu tindakan setelah
audit dan validasi lokal lulus.

## Phaidon Bab 3

- Judul: **“Berlatih Mati, Jiwa Tak Musnah seperti Asap”**, 24 paragraf baca
  `PHA-3.01`–`PHA-3.24`.
- Cakupan: tepat lanjut akhir Bab 2 (definisi mati sebagai perpisahan jiwa
  dan tubuh), dari pertanyaan tentang kenikmatan makan, minum, cinta, dan
  perhiasan tubuh; filsuf membebaskan jiwa dari tubuh dan indera; yang
  mutlak didekati akal semata; pemurnian sebagai latihan mati; keberanian
  dan penguasaan diri sejati bersama kebijaksanaan; keberatan Kebes bahwa
  jiwa mungkin musnah terpencar seperti asap atau udara; sampai argumen
  siklus lawan bahwa yang hidup lahir dari yang mati, ditutup kesimpulan
  jiwa yang baik mempunyai bagian lebih baik daripada jiwa yang jahat.
- Argumen ingatan (*recollection*) belum masuk; ia dimulai pada bab
  berikutnya ketika Kebes menyebut ajaran bahwa pengetahuan adalah
  pengingatan kembali.
- Sumber: Plato, *Phaedo*, terjemahan Benjamin Jowett, Project Gutenberg
  eBook #1658. Teks Inggris dipertahankan persis; percakapan digabung dan
  paragraf panjang dipecah secara editorial. Rujukan silang penerjemah
  “(But compare Republic.)” dipertahankan pada teks Inggris, tidak
  diterjemahkan sebagai ucapan tokoh.
- Katalog dan metadata buku menjadi *Phaidon* Bab 1–3 dapat dibaca;
  navigasi Bab 2 kini menunjuk Bab 3.

## Perbaikan 1 — tombol katalog cukup “Baca”

- Semua `read_label` di `content/catalog.json` menjadi `Baca` saja, bukan
  “Baca Pembelaan Sokrates”, “Baca Kriton”, “Baca Phaidon”, atau
  “Baca Al-Arba‘in an-Nawawiyah”.
- Generator (`tools/build.mjs`) kini selalu menulis `readLabel: 'Baca'`
  untuk buku yang mempunyai `read_url`, apa pun isi katalog, sehingga buku
  mendatang konsisten.
- Validator (`tools/validate.mjs`) menolak `read_label` selain `Baca`.
- Panel admin (`admin/config.yml`) memberi nilai bawaan `Baca`.
- Hash katalog berubah, sehingga `index.html` memuat
  `assets/app.js?v=4536c9b2a073` dan label beranda tidak tertahan cache.

## Perbaikan 2 — daftar isi kitab selesai tanpa penanda berikutnya

- Generator daftar isi hadis sebelumnya selalu menambahkan baris
  “Hadis berikutnya — Dalam penyiapan”, termasuk untuk Al-Arba‘in yang
  sudah selesai, sehingga muncul sisa “43 Hadis berikutnya”.
- Kini, bila kitab berstatus `completed`, baris penutupnya adalah
  “❦ Selesai — 42 hadis selesai” (dari `completed_toc_note`), sejajar
  dengan daftar isi buku Klasik Dunia yang selesai.
- Buku selesai lain diperiksa: daftar isi *Pembelaan Sokrates* dan
  *Kriton* sudah benar tanpa penanda “Dalam penyiapan”; *Phaidon* yang
  belum selesai tetap menampilkan “Bab berikutnya — Dalam penyiapan”.

## Validasi

- Rekonstruksi basis `main` 5229324 valid sebelum perubahan.
- `node tools/build.mjs` menulis 68 file hasil.
- `node tools/validate.mjs` lulus.
- `node tools/build.mjs --check` lulus (68 file hasil mutakhir).
- Simulasi overlay delta ke basis `main` juga harus lulus validator dan
  build-check sebelum unggah.

Label kualitas tetap jujur: draf terjemahan AI yang disunting Ren, belum
melalui editor manusia independen. Lisensi terjemahan menunggu keputusan
proyek.

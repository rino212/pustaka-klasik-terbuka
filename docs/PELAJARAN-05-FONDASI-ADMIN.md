# Pelajaran 05 — Fondasi Admin & Editor

Paket ini menyiapkan fondasi pengelolaan bersama tanpa mengubah tampilan
baca “seperti buku” yang sudah disetujui.

## Yang berubah

1. **Satu sumber kebenaran:** seluruh isi yang dapat diedit kini di `content/`
   (katalog, beranda, buku, bab, hadis, halaman). File JSON lama di folder
   per-buku menjadi penunjuk `moved_to` agar tidak ada dua salinan isi.
2. **Generator** `tools/build.mjs` (Node, tanpa dependensi) membuat
   `index.html`, `baca/*.html`, `halaman/*.html`, `assets/app.js`, dan
   `data/books.json` dari `content/`. Hasilnya ikut paket ini, jadi situs
   tetap bekerja dari branch root seperti sekarang.
3. **Validator** `tools/validate.mjs` memeriksa skema dasar, ID paragraf
   berurutan, field sumber/hak/kualitas, placeholder, dan tautan relatif.
4. **GitHub Actions:** workflow *Validasi isi* berjalan pada Pull Request;
   workflow *Terbitkan GitHub Pages* membangun situs dari Actions.
5. **Panel editor** Decap CMS di `admin/` dengan formulir Bahasa Indonesia
   dan alur draf → review → terbit (editorial workflow). Login **belum
   aktif** sampai OAuth Worker dikonfigurasi.
6. **OAuth Worker** di `oauth-worker/` untuk login GitHub yang aman.
7. **Persetujuan:** `.github/CODEOWNERS` dan template Pull Request.

## Cara mengunggah paket ini

1. Ekstrak ZIP, masuk ke folder hasil ekstrak, pilih semua isinya (Ctrl+A).
2. GitHub → **Add file → Upload files**, seret **isi folder** (bukan folder
   luarnya) ke repositori `rino212/pustaka-klasik-terbuka`.
3. Commit message persis:

   `Siapkan fondasi admin dan editor`

4. Klik **Commit changes**, tunggu beberapa menit, lalu periksa situs tidak
   berubah: beranda, Bab 1–3 *Pembelaan Sokrates*, Hadis 1, dan ikon panelnya.
5. Buka tab **Actions** di GitHub: workflow *Validasi isi* harus hijau.

## Langkah manual setelah unggahan (berurutan)

1. **Jangan** mengubah sumber GitHub Pages sebelum paket terunggah dan
   workflow validasi hijau. Setelah hijau, boleh beralih:
   **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   Workflow *Terbitkan GitHub Pages* kemudian membangun dan menerbitkan
   situs setiap ada merge ke `main`. Bila belum beralih pun situs tetap hidup
   dari branch root karena hasil generator ikut terunggah.
2. Aktifkan login editor mengikuti `docs/PANDUAN-ADMIN-EDITOR.md`:
   buat Worker Cloudflare → buat GitHub OAuth App → isi secret di Worker →
   ganti `base_url` di `admin/config.yml` → login di `/admin/`.
   **Jangan mengirim client secret ke chat.**
3. Aktifkan branch protection `main` seperti panduan (require Pull Request,
   1 approval, code owner review, dismiss stale, conversation resolution).
4. Undang editor pertama sebagai kolaborator **Write**, lalu uji mengubah
   satu kata lewat panel editor sampai Pull Request-nya terbit.

Setelah fondasi ini aktif, melanjutkan Bab 4 dan buku berikutnya dapat
dilakukan bersama editor tanpa mengunggah ZIP manual lagi.

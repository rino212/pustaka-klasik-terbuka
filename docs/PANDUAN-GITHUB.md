# Panduan Membuat Situs Permanen di GitHub

## 1. Buat repositori

1. Masuk ke GitHub.
2. Klik tombol **+** di kanan atas → **New repository**.
3. Isi:
   - **Repository name:** `pustaka-klasik-terbuka`
   - **Description:** `Perpustakaan buku klasik dunia dan khazanah Islam dalam Bahasa Indonesia`
   - Pilih **Public**.
   - Jangan centang README, .gitignore, atau license bila akan mengunggah paket starter ini, agar tidak bentrok.
4. Klik **Create repository**.

## 2. Unggah file starter

1. Ekstrak ZIP starter di laptop.
2. Pada halaman repositori kosong, klik **uploading an existing file**.
3. Seret **isi folder** starter — bukan foldernya dan bukan file ZIP-nya.
4. Pastikan `index.html` berada di tingkat teratas repositori.
5. Tulis commit message: `Fondasi awal Pustaka Klasik Terbuka`.
6. Klik **Commit changes**.

## 3. Nyalakan GitHub Pages

1. Buka tab **Settings** pada repositori.
2. Di menu kiri pilih **Pages**.
3. Pada **Build and deployment → Source**, pilih **Deploy from a branch**.
4. Pilih branch **main** dan folder **/(root)**.
5. Klik **Save**.
6. Tunggu beberapa menit, lalu muat ulang halaman Pages. Alamat situs berbentuk:

```text
https://USERNAME.github.io/pustaka-klasik-terbuka/
```

## 4. Setelah situs hidup

Kirim alamat repositori atau alamat GitHub Pages kepada Ren untuk diperiksa. Tahap berikutnya:

1. Memasukkan Bab 1 *Apology* sebagai buku pertama yang benar-benar dapat dibaca.
2. Memilih satu matn Islam pendek sebagai uji koleksi Khazanah Islam.
3. Menyiapkan panel admin berbasis GitHub.
4. Menghubungkan domain sendiri bila nama proyek sudah final.

## Catatan permanensi

- Repositori GitHub adalah gudang sumber dan riwayat revisi.
- GitHub Pages adalah penayang situs; laptop tidak perlu menyala dan tidak perlu IP publik.
- Domain sendiri kelak membuat alamat publik tidak bergantung pada username GitHub.
- Cadangan berkala tetap dibuat di laptop dan satu tempat lain.
- Jangan pernah mengunggah kata sandi, token, atau client secret ke repositori.

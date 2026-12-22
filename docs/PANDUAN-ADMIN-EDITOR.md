# Panduan Admin & Editor Pustaka Klasik Terbuka

Dokumen ini menjelaskan login, peran, cara mengubah teks yang salah, cara
menambah bab/halaman/buku, dan cara persetujuan bekerja.

## Gambaran besar

```text
Editor login GitHub di /admin/
        │  (OAuth lewat Cloudflare Worker)
        ▼
Decap CMS menyimpan draf  ──►  branch + Pull Request di GitHub
        │
Editor/Admin memeriksa diff, meminta perbaikan atau menyetujui
        │  merge ke main
        ▼
GitHub Actions memvalidasi + membangun halaman  ──►  GitHub Pages terbit
```

- **Sumber kebenaran** adalah file JSON di `content/`. Halaman di `baca/`,
  `halaman/`, `index.html`, dan `assets/app.js` dihasilkan oleh
  `tools/build.mjs` — jangan diedit manual.
- Tidak ada password khusus situs ini. Setiap orang login dengan akun
  GitHub-nya sendiri. Jangan berbagi akun atau token.

## Peran

| Peran | Siapa | Kemampuan |
|---|---|---|
| **Admin pusat** | Rino (`@rino212`, pemilik repo) | Mengundang/mencabut akses, mengatur branch protection, menyetujui & menerbitkan semua perubahan, mengubah tampilan/fondasi |
| **Editor** | Kolaborator undangan, akses **Write** | Mengedit isi, memeriksa draf, menyetujui (approve) dan menggabungkan (merge) setelah persetujuan wajib terpenuhi |
| **Kontributor** | Kolaborator undangan, akses **Write**, bekerja lewat draf | Membuat draf edit/bab/buku/halaman baru sebagai Pull Request; tidak menerbitkan sendiri |
| **Pembaca** | Semua orang | Membaca tanpa akun |

Catatan jujur soal batas izin: izin GitHub berlaku per repositori, bukan per
buku. File `.github/CODEOWNERS` mewajibkan persetujuan penanggung jawab untuk
jalur tertentu, tetapi editor Write secara teknis tetap dapat mengusulkan
perubahan di bagian lain. Bila kelak diperlukan kunci per buku yang ketat,
solusinya organisasi GitHub dengan tim per koleksi atau repositori terpisah.

## Mengaktifkan login (sekali saja, oleh Rino)

Login belum aktif sampai langkah ini selesai. Panel di `/admin/` akan
menampilkan pesan “belum terhubung” selama `base_url` belum diganti.

### 1. Buat Worker di Cloudflare (gratis)

1. Buat akun di <https://dash.cloudflare.com> (boleh memakai email yang sama).
2. Menu **Workers & Pages → Create → Worker**, beri nama misalnya
   `pustaka-klasik-terbuka-auth`, lalu **Deploy**.
3. Buka Worker itu → **Edit code**, hapus isi contoh, salin seluruh isi
   `oauth-worker/worker.js` dari repositori, lalu **Deploy** lagi.
4. Catat URL Worker, bentuknya `https://pustaka-klasik-terbuka-auth.<subdomain>.workers.dev`.

### 2. Buat GitHub OAuth App

1. GitHub → foto profil → **Settings → Developer settings → OAuth Apps →
   New OAuth App**.
2. **Application name:** `Pustaka Klasik Terbuka Editor`
3. **Homepage URL:** `https://rino212.github.io/pustaka-klasik-terbuka/`
4. **Authorization callback URL:** URL Worker + `/callback`,
   contoh `https://pustaka-klasik-terbuka-auth.<subdomain>.workers.dev/callback`
5. Klik **Register application**, lalu **Generate a new client secret**.
6. **Jangan kirim client secret ke chat** dan jangan menaruhnya di file repo.

### 3. Isi secret di Worker

Di Cloudflare: Worker → **Settings → Variables and Secrets**, tambahkan:

- `GITHUB_CLIENT_ID` — Client ID dari OAuth App
- `GITHUB_CLIENT_SECRET` — client secret (pilih tipe **Secret**/encrypt)
- `ALLOWED_ORIGINS` — `https://rino212.github.io`

Lalu **Deploy** ulang Worker.

### 4. Hubungkan panel editor

1. Di repositori, buka `admin/config.yml`, ganti baris `base_url` menjadi URL
   Worker Anda, contoh:
   `base_url: https://pustaka-klasik-terbuka-auth.<subdomain>.workers.dev`
2. Commit perubahan itu (mis. `Hubungkan login editor`).
3. Buka `https://rino212.github.io/pustaka-klasik-terbuka/admin/` dan klik
   **Login with GitHub**. Setujui akses; Anda masuk sebagai admin.

## Mengundang editor/kontributor

1. Minta username GitHub orang tersebut (mereka membuat akun sendiri dan
   wajib mengaktifkan **2FA**).
2. Repositori → **Settings → Collaborators → Add people**, masukkan username,
   beri akses **Write**.
3. Mereka menerima undangan lewat email/GitHub, lalu dapat login di `/admin/`.
4. Untuk mencabut akses: **Settings → Collaborators → Remove**. Akses panel
   editor mereka langsung berhenti karena login bergantung pada izin repo.

## Mengunci branch `main` (branch protection)

Setelah paket Pelajaran 05 terunggah dan workflow **Validasi isi** hijau:

1. Repositori → **Settings → Branches → Add branch protection rule**
   (atau **Rules → Rulesets**).
2. **Branch name pattern:** `main`
3. Aktifkan:
   - **Require a pull request before merging**
   - **Require approvals** — minimal **1**
   - **Require review from Code Owners**
   - **Dismiss stale pull request approvals when new commits are pushed**
   - **Require conversation resolution before merging**
   - (Opsional) **Require status checks**: pilih `validate`
4. **Include administrators**: bila diaktifkan, Rino pun harus lewat Pull
   Request untuk mengubah `main` (lebih aman, sedikit lebih lambat). Bila tidak
   diaktifkan, Rino tetap dapat commit langsung untuk keadaan darurat, tetapi
   editor/kontributor tetap terkunci aturan. Saran awal: **tidak diaktifkan**
   dulu sampai alur editor terbukti nyaman, lalu aktifkan.
5. Simpan.

Konsekuensi penting: setelah aturan ini aktif, unggahan ZIP manual langsung ke
`main` oleh kolaborator tidak bisa lagi; semua perubahan isi berjalan lewat
draf Pull Request. Rino sebagai admin tetap dapat mengunggah bila
“Include administrators” tidak diaktifkan.

## Mengubah teks yang salah (editor)

1. Login di `/admin/`.
2. Pilih koleksi, misalnya **Bab — Klasik Dunia → Bab 2**.
3. Cari paragraf berdasarkan ID-nya (mis. `APO-2.29`), ubah terjemahan,
   teks asli, pembicara, atau catatannya.
4. Klik **Save** — tersimpan sebagai **draf** (branch + Pull Request),
   belum tampil di situs.
5. Pindahkan status ke **In review / Ready** agar editor/admin memeriksa.
6. Pemeriksa membuka Pull Request di GitHub, melihat diff (teks lama vs baru),
   lalu **Approve** atau **Request changes** dengan komentar.
7. Setelah disetujui, klik **Publish** di panel editor atau **Merge** di
   GitHub. Situs terbit ulang otomatis; riwayat perubahan tersimpan dan
   dapat dibatalkan (revert) bila keliru.

## Menambah bab, halaman, atau buku

- **Bab baru:** Admin → **Bab — Klasik Dunia → New**; isi slug, slug buku
  induk, nomor, judul, pengantar, paragraf dwibahasa, glosarium, catatan,
  refleksi, kolofon, sumber, status hak, dan status kualitas. Simpan sebagai
  draf untuk diperiksa. Setelah diterbitkan, jalankan generator (atau minta
  admin menjalankannya) agar halaman baca dan daftar isi terbentuk; workflow
  Pages juga membangun ulang saat merge.
- **Hadis/matn baru:** Admin → **Hadis / Matn — Khazanah Islam → New**;
  isi teks Arab berharakat, transliterasi, terjemahan, penjelasan, takhrij,
  audit sumber/hak, dan label kualitas.
- **Buku baru:** buat entri di **Buku — Klasik Dunia/Khazanah Islam**, lalu
  tambahkan kartunya di **Katalog & Beranda → Katalog Buku**. Buku tanpa bab
  tampil sebagai pilot/kurasi awal tanpa tombol baca.
- **Halaman situs:** Admin → **Halaman Situs → New**; halaman berstatus
  “Dapat dibaca” dihasilkan ke `halaman/<slug>.html`.

Setiap usulan wajib mengisi **sumber, status hak cipta, dan status kualitas**.
Checklist lengkap otomatis muncul di template Pull Request.

## Open authoring (belum dibuka)

Saat ini `open_authoring: false`: hanya kolaborator undangan yang dapat
mengedit. Kelak, bila ingin menerima usulan dari publik tanpa memberi akses
repo, ubah menjadi `true` di `admin/config.yml`. Kontributor luar akan
bekerja di fork mereka sendiri dan perubahan masuk sebagai Pull Request yang
hanya dapat diterbitkan admin/editor. Buka fitur ini hanya bila siap
memoderasi spam.

## Keamanan

- Aktifkan **2FA** di akun GitHub admin dan semua editor.
- Jangan berbagi password, token, atau client secret; jangan menaruh secret
  di repositori.
- Beri akses **Write** hanya kepada orang yang dikenal; cabut akses yang
  tidak lagi diperlukan.
- Semua perubahan tercatat atas nama akun GitHub masing-masing — itulah
  jejak auditnya.

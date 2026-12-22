# OAuth Worker — login editor Pustaka Klasik Terbuka

Worker Cloudflare kecil ini menjadi perantara login GitHub untuk panel editor
Decap CMS di `/admin/`. GitHub Pages bersifat statis sehingga tidak dapat
menyimpan client secret; Worker inilah yang memegang secret itu dengan aman.

- `GET /auth` — memulai login GitHub (state anti-CSRF bertanda tangan).
- `GET /callback` — menerima kode dari GitHub, menukarnya menjadi token, lalu
  mengirim token hanya ke origin situs yang diizinkan (`ALLOWED_ORIGINS`).
- Secret hanya dari environment: `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`.
  Jangan pernah menulis secret di repositori atau mengirimnya ke chat.

Panduan pemasangan langkah demi langkah ada di `../docs/PANDUAN-ADMIN-EDITOR.md`.

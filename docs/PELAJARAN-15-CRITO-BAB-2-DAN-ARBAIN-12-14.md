# Pelajaran 15 — Bab 2 *Kriton* dan Hadis 12–14 *Al-Arba‘in*

Paket delta ini menambahkan **Bab 2 *Kriton*: “Uang, Thessaly, dan Hidup yang Baik”** (23 paragraf baca CRI-2.01–CRI-2.23) dan **Hadis 12–14 *Al-Arba‘in an-Nawawiyah***. Katalog menjadi *Pembelaan Sokrates* selesai Bab 1–10, *Kriton* Bab 1–2, dan *Al-Arba‘in* Hadis 1–14.

Bab 2 tepat melanjutkan akhir Bab 1. Kriton menawarkan pembayaran informan, uang Simmias dan Kebes, perlindungan Thessaly, alasan anak-anak, dan rasa malu. Sokrates menjawab dengan akal, pendapat ahli, analogi pelatih/atlet, prinsip jiwa yang diperbaiki keadilan, dan hidup yang baik sebagai hidup adil-terhormat. Bab berhenti sebelum prinsip tidak berbuat salah dan tidak membalas kejahatan.

Audit Hadis 12–14: Hadis 12 hasan menurut an-Nawawi tetapi derajat jalurnya diperselisihkan (at-Tirmidzi 2317 gharib, 2318 mursal Ali bin Husain lebih sahih menurut at-Tirmidzi, Ibnu Majah 3976); Hadis 13 sahih muttafaq ‘alaih (Bukhari 13, Muslim 45); Hadis 14 sahih muttafaq ‘alaih (Bukhari 6878, Muslim 1676) dengan penjelasan batasan peradilan/otoritas sah dan larangan main hakim sendiri. Rincian ada di `docs/ARBAIN-HADIS-12-14.md`.

Delta relatif `main` sesudah merge PR #1 memuat seluruh berkas hasil generator yang berubah, termasuk `index.html`, agar `node tools/build.mjs --check` di CI tidak gagal karena halaman hasil generator tertinggal. Simulasi overlay delta ke basis tersebut menjalankan `node tools/validate.mjs` dan `node tools/build.mjs --check`.

Commit yang disarankan: `Tambah Kriton Bab 2 dan Hadis 12-14 Al-Arba'in`.

# Pelajaran 26 — Euthyphro Bab 3–4 dan Shaid al-Khatir Khathirah 6–25

Paket gabungan di atas `main` commit `e7719c3` (Euthyphro Bab 1–2,
Shaid al-Khatir Muqaddimah dan Khathirah 1–5). Paket Shaid kumulatif
Khathirah 16–25 diimpor sekali; paket Khathirah 6–15 tidak diimpor
terpisah. Overlay selektif: katalog dan status buku lain tidak mundur.

## Euthyphro Bab 3–4

Plato, *Euthyphro*, terjemahan Benjamin Jowett, Project Gutenberg
#1642. Bab 3 “Dicintai karena Saleh, Bukan Saleh karena Dicintai:
Kesalehan sebagai Bagian Keadilan”, 21 paragraf EUT-3.01–3.21, tepat
melanjutkan akhir Bab 2 sampai definisi bagian keadilan yang mengurus
para dewa. Bab 4 “Pelayanan kepada Dewa dan Perdagangan Doa-Kurban:
Definisi yang Berputar seperti Daedalus”, 23 paragraf EUT-4.01–4.23,
berakhir “One of the two must be true.” Penutup dialog (ajakan memulai
lagi dan Euthyphro pergi) belum dimasukkan dan menjadi bab penutup
berikutnya. Label draf terjemahan AI disunting Ren, belum editor
manusia independen; lisensi menunggu keputusan proyek.

## Shaid al-Khatir Khathirah 6–25

Ibnu al-Jauzi, edisi Dar al-Qalam Damaskus cetakan pertama 1425
H/2004 M, penyunting Hasan as-Samahi Suwaidan, dirujuk melalui
Maktabah Syamilah `shamela.ws/book/12028` dan dibandingkan cetakan
al-Khanji serta tahqiq Amir bin Ali Yasin. Katalog menjadi
Muqaddimah dan Khathirah 1–25 dari sekitar 373 khathirah. Syarah
mendalam tiap unit melampaui 650 kata; takhrij dicatat jujur termasuk
riwayat lemah, kisah tanpa sanad, dan varian redaksi. Catatan audit
rinci ada di `docs/SHAID-AL-KHATIR-KHATHIRAH-06-15.md` dan
`docs/SHAID-AL-KHATIR-KHATHIRAH-16-25.md`, termasuk koreksi audit Ren:
pemulihan bagian Khathirah 19 yang hilang dan sanad Yusuf, harakat
yang bertentangan makna, tanda tambahan/pulihan, atribusi Qur’ani
Khathirah 15, pagar historis dan kesehatan jiwa, serta label Ren.
Keterbatasan akses Syamilah sesudah halaman /47 (batas laju 429)
dinyatakan terbuka; verifikasi visual halaman demi halaman masih
diperlukan. Harakat pelengkapan editorial, belum ditinjau ahli
independen. Lisensi terjemahan dan syarah menunggu keputusan proyek.

## Validasi

`node tools/build.mjs`, `node tools/validate.mjs`, dan
`node tools/build.mjs --check` lulus; simulasi overlay delta ke
rekonstruksi basis `e7719c3` juga lulus. Semua tombol katalog hanya
“Baca”. Verifikasi halaman hidup dilakukan pada jadwal malam sesuai
keputusan Rino, bukan saat unggah jam kerja.

## Pesan commit saran

```text
Tambah Euthyphro Bab 3-4 dan Shaid al-Khatir Khathirah 6-25
```

# Shaid al-Khatir — Khathirah 46–55

Paket kumulatif di atas `main` ce65341 (Muqaddimah + Khathirah 1–25 sudah hidup; Euthyphro Bab 1–4). Paket ini memuat unit Khathirah 26–55 sehingga setelah diimpor katalog berbunyi "Muqaddimah dan Khathirah 1–55 dapat dibaca". Paket 56–65 memuat paket ini; cukup impor paket terakhir sekali.

## Unit dan kata syarah (hitungan validator)

| ID | Judul editorial | Kata |
|---|---|---:|
| SHA-46 | Waspadalah Berlonggar-longgar pada Hal yang Kerusakannya Tidak Aman | 1.203 |
| SHA-47 | Sesungguhnya Allah Tidak Bisa Dikelabui | 1.031 |
| SHA-48 | Memperbaiki Badan Sebab Memperbaiki Agama | 1.211 |
| SHA-49 | Masalah Sifat-sifat Allah | 1.264 |
| SHA-50 | Kelembutan Allah kepada Hamba-hamba-Nya | 1.035 |
| SHA-51 | Perkara-Perkara Bergantung pada Sebab | 961 |
| SHA-52 | Perintah kepada Mukmin untuk Bersih-Bersih | 934 |
| SHA-53 | Allah Menciptakan Panas dan Dingin untuk Kemaslahatan Badan | 946 |
| SHA-54 | Sabar atas Qadha dan Apa yang Membantu untuknya | 1.011 |
| SHA-55 | Ridha atas Qadha dan Apa yang Membantu untuknya | 955 |

Judul khathirah buatan penyunting edisi modern; penulis hanya membuka dengan kata *fashl*. Harakat dilengkapi editorial. Terjemahan dan syarah tulisan baru; catatan kaki penyunting tidak disalin. Ejaan nama penyunting diseragamkan "Hasan as-Samahi Suwaidan" pada unit baru.

## Sumber dan akses

Acuan Syamilah shamela.ws/book/12028, edisi Dar al-Qalam Damaskus cetakan pertama 1425 H/2004 M. Dibuka langsung: 46 /133–135, 47 /136, 48 /137–140, 49 /141–143, 50 /144–145, 51 /146–148, 52 /149–152, 53 /153, 54 /154–156, 55 /157. Halaman /146 sempat 429 pada pemeriksaan batas sebelumnya lalu terbuka pada pemeriksaan berikutnya; /158 terkena 429 dan tidak diulang — sisa Khathirah 55 ditetapkan dari cuplikan terindeks edisi yang sama dibandingkan transkripsi pembanding terbuka (taghrib/ablibrary). Tahqiq Amir bin Ali Yasin tidak dibuka langsung dan tidak diklaim. Varian redaksi dicatat per unit di `source_audit`, termasuk klausa bertanda kurung siku Khathirah 48 dari transkripsi pembanding karena teks Syamilah melompat, dan kekeliruan nama al-Khansa'/Layla al-Akhyaliyah pada Khathirah 49 yang dicatat tanpa mengubah matn diam-diam.

## Takhrij penting

48 hadis hakim marah sahih muttafaq 'alaih; 49 hadis kematian disembelih dan az-Zahrawain sahih, perbedaan ulama soal sifat dicatat, syarah bukan fatwa; 51 hadis berobat dan 70.000 sahih, *i'qilha wa tawakkal* diperselisihkan; 52 riwayat qulhan dan keutamaan berlipat shalat bersiwak lemah dan dilabeli, asal siwak sahih; 53 kedokteran klasik bukan nasihat medis kini; 54–55 hadis tikar Umar, sayap nyamuk, dan qudsi nawafil sahih/hasan, syair dan hikayah Rabi'ah bukan hadis.

## Validasi

`node tools/build.mjs`, `node tools/validate.mjs`, `node tools/build.mjs --check` lulus; build kedua idempoten. Katalog buku lain identik selain entri shaid-al-khatir (Euthyphro Bab 1–4 dipertahankan).

Belum terverifikasi: harakat kata demi kata, halaman /158 langsung, redaksi persis sebagian atsar/ucapan, tahqiq Yasin langsung.

Pesan commit saran: `Tambah Shaid al-Khatir Khathirah 46-55 dengan syarah mendalam`

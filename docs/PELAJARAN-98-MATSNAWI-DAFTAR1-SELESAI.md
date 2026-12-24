# Pelajaran 98 — Matsnawi Daftar 1 Selesai sampai Penutup

Delta direct-main dari basis commit df02460 (katalog 28 judul, Matsnawi unit 01.124 bait 2237, Dante Paradiso 4–15 upload_order 94). Unggahan jam kerja tanpa verifikasi live; verifikasi malam mengikuti antrean.

## Impor final

- Empat paket diimpor selektif unit barunya saja: 01.125–01.144 (20), 01.145–01.174 (30), 01.175–01.204 (30, sesudah perbaikan blocker), 01.205–01.223 (19, penutup terverifikasi total 4.013 bait Ganjoor). Katalog/metadata utuh paket tidak diimpor.
- **Duplikat dibuang dan renumber:** unit paket 01.175–01.176 mengulang persis 01.173–01.174 (36 bait), keduanya dibuang; unit 01.177–01.223 dinomori ulang menjadi **01.175–01.221** (id/slug/page_slug/unit_number/done_key dan semua rujukan nomor unit di intro, status, source_audit, dan quotation_audit disesuaikan). Label bait terkoreksi dipertahankan apa adanya.
- **Overlap dipangkas:** sepuluh bait terakhir unit 01.202 sama isinya dengan sepuluh bait pertama unit berikutnya; unit 01.202 dipertahankan utuh dan tumpang tindih dipangkas dari awal unit **01.203** pada ketiga field teks, yang kini **8 bait berlabel 3687–3694** dengan judul, meta, source_name, frasa syarah, faedah/pelajaran/pertanyaan, global_meaning, dan audit kutipan disesuaikan. Selisih enam nomor antara label hitungan proyek (01.202 berakhir 3680) dan label ekor Ganjoor (01.203 mulai 3687) dinyatakan terbuka di kedua unit dan bukan celah bait.
- Hasil akhir: **221 unit Daftar 1 + muqaddimah, 3.966 bait tampil unik tanpa duplikat**, penutup unit 01.221 bait 4001–4013 (13 bait) «صبر آرد آرزو را نه شتاب / صبر کن والله اعلم بالصواب».

## Elipsis terbuka dan status

- **47 bait tidak dimuat dan dielipsiskan terbuka:** 6 bait Ganjoor bagian 29 di antara unit 01.34–01.35, dan 41 bait (18 bait penutup bagian 150 + seluruh 23 bait bagian 151 tentang Bal'am Ba'ura, bait 3282–3322) di antara unit **01.182–01.183** dengan tanda `[...]` di awal unit 01.183. Rangkaian Daftar 1 belum matn utuh pada dua sambungan itu sampai bait-baitnya disusun kelak.
- Status katalog/buku: **Daftar 1 selesai sampai penutup** (muqaddimah dan bait 1–4013 dapat dibaca, total Ganjoor 4.013 bait dalam 172 bagian), **kitab belum utuh** — Daftar 2–6 belum dimuat, `completed=false`. upload_order **95** (Dante 94), minutes **1367** (skala bait tampil 771 × 3966/2237).
- Syarah unit baru 778–1.025 kata/unit (rumus validator), 6 frasa persis matn, pagar bukan fatwa/wahyu/takfir, label "Draf AI disunting Ren", atribusi Ganjoor. Vokalisasi Persia belum ditinjau ahli; kolasi antar-edisi belum (Nicholson 4.003 bait); halaman Ganjoor bagian 94, 106, 147, dan 170 tidak menampilkan teks dan dicocokkan lewat indeks/cermin, dinyatakan terbuka.

## Katalog dan tampilan

- 28 judul; daftar terbaru dulu Matsnawi (95), Dante (94); populer 5+5; daftar 15 judul/halaman.
- Reader geser kanan = berikutnya, kontrol ringkas, zoom/landscape, hero teks kecil, kartu pengarang—judul asli, footer Syamil Pustaka + penghitung, admin Worker aktif — tidak regresi (tools dan admin identik basis; hanya data katalog hasil generator yang berubah).
- Generator (2.158 file), validator, dan build --check lulus lokal; simulasi overlay delta ke basis lulus build/validate dan identik staging.

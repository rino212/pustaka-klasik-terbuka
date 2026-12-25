# Pelajaran 113 — Penanda “Dalam penyiapan” di daftar isi al-Muwaththa’

Temuan verifikasi malam 25 Desember 2026: daftar isi *al-Muwaththa’* Imam Malik
masih memuat 10 baris “Dalam penyiapan” padahal kitab tamat 61 kitab,
entri editorial 1–1819.

## Akar masalah

1. Metadata kitab `content/khazanah-islam/books/al-muwaththa.json` berstatus
   “Selesai — Kitab 1–61 tuntas…” tetapi field `completed` masih `false`,
   sehingga generator menambahkan baris “Kitab berikutnya — Dalam penyiapan”
   dan navigasi unit terakhir pun belum menandai selesai.
2. Sembilan kitab kecil (4, 11, 13, 33, 35, 44, 59, 60, 61) seluruh isinya
   termuat di dalam unit lintas kitab milik kitab sebelumnya, jadi tidak ada
   unit dengan `fasal_number` kitab itu. Deteksi lintas generator hanya
   mencari pola “Kitab N —” di `fasal_title_id` unit, padahal judul unit
   lintas menyebut nama kitab (mis. “Kitab Sahw 1–3”), bukan nomornya,
   sehingga kesembilannya jatuh ke baris “Dalam penyiapan”.

## Perbaikan

- `completed: true` beserta `completed_toc_note` dan `completed_nav_label`.
- Tiap fasal lintas diberi field eksplisit `contained_in` berisi `page_slug`
  unit yang memuatnya (4→muw-03-07, 11→muw-10-01, 13→muw-12-01,
  33→muw-32-02, 35→muw-34-01, 44→muw-43-02, 59/60/61→muw-58-01);
  generator memakai field itu lebih dulu sebelum deteksi pola judul.
  Baris daftar isi kitab-kitab itu kini tautan “Termuat dalam unit lintas kitab”.
- Validator mengunci: status berawalan “Selesai” wajib `completed: true`,
  dan daftar isi buku `completed` tidak boleh memuat “Dalam penyiapan”.

Pola umum: kitab yang tamat wajib ditutup dengan `completed: true` pada
unggahan penutupnya, dan kitab/bab kecil yang termuat lintas unit dinyatakan
eksplisit dengan `contained_in`, bukan ditebak dari judul.

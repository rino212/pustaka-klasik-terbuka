# Audit Hayy ibn Yaqzhan — Unit 00.02–06.05 (penutup kitab)

Audit Ren atas empat paket kelanjutan sesudah contoh pola 5 unit
(HAY-00.01 + HAY-01.01–01.04): 00.02–02.07 (10 unit), 03.01–04.08
(10 unit), 04.09–06.01 (10 unit), dan 06.02–06.05 (4 unit).
Total unit baru **34**, total kitab **39 unit** (Muqaddimah 4 unit +
kisah Bagian 1–6 sebanyak 35 unit). Impor selektif unit baru saja;
katalog dan metadata utuh paket tidak diimpor. Label persis
"Draf AI disunting Ren, belum ditinjau ahli independen."
Lisensi terjemahan dan syarah menunggu keputusan proyek.

## Penomoran dan kesinambungan

Penomoran paket sama dengan penomoran basis (Bagian.unit), bukan
penomoran baru: unit 00.02–00.04 melengkapi Muqaddimah sesudah
00.01 dan dibaca sebelum Bagian 1; Bagian 1 sudah ada di contoh
pola sehingga tidak didobel; 02.01–06.05 melanjutkan sesudah 01.04
tanpa celah dan tanpa duplikat (00: 4, 01: 4, 02: 7, 03: 2, 04: 10,
05: 7, 06: 5). Batas paragraf Muqaddimah 1–32 dan kisah awal
33–85 berurutan; kelanjutan kisah mengikuti Syamilah book/9734
halaman 3–30 berurutan.

## Penutup terverifikasi

Unit terakhir HAY-06.05 adalah penutup kitab. Matnnya berakhir
dengan salam penulis yang sama dengan baris terakhir Syamilah
book/9734 halaman 30 (halaman terakhir kitab 30 halaman itu):
pertemuan dan perpisahan dengan Asal dan Salaman, permintaan maaf
Hayy kepada Salaman, kembali beribadah di pulau sampai yakin
(kematian) datang, lalu pengakuan penulis soal rahasia yang
dibuka, permohonan uzur dan ampunan, dan salam penutup.
Karena itu metadata buku ditandai `completed: true`.

## Audit substansi

- Semua 34 unit baru: matn Arab berharakat dengan 0 token gundul
  (token >1 huruf tanpa harakat), syarah 725–929 kata menurut
  rumus validator (minimum 650), 6 frasa Arab persis terdapat
  dalam matn, 7 faedah, rujukan ≥4, audit kutipan tiap unit.
- Takhrij jujur: ayat ditandai ayat/gema ayat; hadis qudsi wali
  (04.05) dan gema hadis qudsi (05.06) dinyatakan sahih dalam
  Shahih al-Bukhari (dan Muslim untuk gema 05.06) tanpa nomor
  hadis karena belum diverifikasi langsung; tidak ada hadis
  dhaif yang dijadikan dalil dalam rangkaian ini; syair/ucapan
  tokoh yang nisbatnya diperselisihkan dinyatakan apa adanya.
- Pagar substansi: argumen akal–wahyu, uzlah, fana/musyahadah,
  dan kritik atas jumhur/fuqaha disajikan sebagai alegori Ibnu
  Thufail dengan tanggapan Asy'ari/Maturidi/Atsari/fuqaha,
  al-Ghazali, Ibnu Sina, dan Ibnu Rusyd ber-atribusi hormat;
  bukan fatwa, bukan vonis takfir atau vonis atas komunitas masa
  kini, uzlah bukan meninggalkan keluarga/tanggung jawab/obat.
  Agama pulau tetangga tidak disamakan diam-diam dengan Islam.

## Koreksi audit saat impor

1. Awalan "Bagian N —" pada `fasal_title_id` unit Bagian 2–6
   dihapus agar tidak dobel di daftar isi, mengikuti koreksi
   contoh pola; entri metadata paket yang judul Arabnya gundul
   dan berawalan "Bagian N —" tidak diimpor apa adanya.
2. Judul Arab Bagian 6 diluruskan menjadi ejaan Asal mengikuti
   matn Syamilah dan metadata basis; varian Absal dinyatakan
   terbuka di `source_reference` buku.
3. Lompatan senyap antara 06.04 dan 06.05 ditutup secara jujur:
   uraian Syamilah halaman 29 tengah (tabir azab, golongan yang
   hanya memegang dunia, tingkatan manusia) tidak dimuat paket
   tanpa penanda; audit menambahkan penanda [...] di akhir
   matn dan terjemahan 06.04 serta keterangan lompatan itu di
   intro 06.04 dan 06.05.
4. Keterangan kejujuran terjemahan ditambahkan ke
   `source_audit.text_basis` semua unit baru: terjemahan
   Indonesia bersifat ringkas mengikuti potongan matn
   berelipsis, bukan terjemahan harfiah lengkap seluruh kitab
   (rasio panjang terjemahan terhadap matn menurun sampai
   sekitar sepertiga pada unit Bagian 5–6), dan jumlah penanda
   [...] terjemahan dapat berbeda dari matn karena penggabungan
   kalimat ringkas.
5. Metadata buku dan katalog diperbarui dari basis (bukan dari
   paket): status selesai 39 unit, semua Bagian "Dapat dibaca",
   `completed: true`, katalog tetap 26 judul, upload_order
   Hayy 77. Barnabas tidak disentuh dalam staging ini.

## Keterbatasan jujur

- Muqaddimah dan kisah awal mengikuti transkripsi pembanding
  edisi Ahmad Amin (Dar al-Ma'arif, Dzakhair al-Arab 8, 1952)
  di mashraba.org yang situsnya menyatakan belum terverifikasi;
  Syamilah book/9734 dan OpenITI tidak memuat muqaddimah.
  Syarat verifikasi cetakan fisik edisi Amin atau Gauthier 1900
  sebelum tranche massal **belum terpenuhi** dan tidak diklaim
  terverifikasi; keterbatasan ini dinyatakan di metadata buku
  dan unit-unit muqaddimah.
- Matn adalah potongan berelipsis [...] terbuka (terutama
  Muqaddimah 00.02–00.03 dan Bagian 4–6), bukan teks utuh
  kitab; harakat adalah pelengkapan editorial proyek dan belum
  ditinjau ahli independen; varian redaksi antar-edisi belum
  dikolasi penuh.
- Syarah Bagian 5–6 memuat paragraf pagar/keberimbangan yang
  berulang antar-unit; isi khas tiap unit tetap ada pada makna
  global awal, penjelasan frasa, dan faedah, tetapi pengulangan
  itu dicatat apa adanya.

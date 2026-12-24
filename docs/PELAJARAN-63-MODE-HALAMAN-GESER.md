# Pelajaran 63 — Mode halaman baca geser

Permintaan Rino 24 Desember 2026: teks yang memanjang ke bawah melelahkan
mata dan posisi mudah hilang; halaman baca dibuat per halaman, geser ke
kanan untuk melanjutkan (kiri-ke-kanan sesuai cara baca Indonesia), dapat
di-zoom, dan menyesuaikan portrait/landscape agar teks lebih besar.

## Yang berubah (assets/reader.js + assets/reader.css saja)

- Semua halaman baca (Klasik Dunia dan Khazanah Islam) dibagi menjadi
  halaman-halaman nyaman mata secara adaptif: target kata mengikuti tinggi
  layar, orientasi, dan mode bahasa (berdampingan/Arab+terjemahan lebih
  sedikit kata per halaman; blok Arab berbobot lebih karena hurufnya besar;
  maksimal 8 paragraf per halaman; paragraf sangat panjang menempati
  halamannya sendiri utuh agar keselarasan teks asli tidak rusak).
- Satu halaman tampil; judul bab hanya di halaman pertama, tanda akhir dan
  navigasi bab berikutnya hanya di halaman terakhir.
- Geser/swipe ke kanan = halaman berikutnya, ke kiri = sebelumnya; tombol
  Sebelumnya/Berikutnya, panah keyboard kanan/kiri, PageUp/PageDown,
  Home/End, dan seret tetikus di desktop.
- Indikator "Halaman x dari y" (aria-live) dan garis progres atas mengikuti
  halaman, bukan guliran.
- Posisi tersimpan per bab/unit di localStorage (`pkt-page-<berkas>`,
  menyimpan paragraf awal halaman) sehingga membuka lagi bab yang sama
  kembali ke halaman terakhir.
- Ukuran huruf, mode bahasa, dan perubahan orientasi/ukuran layar memicu
  repaginasi dengan paragraf awal halaman dipertahankan — memperbesar huruf
  tidak menghilangkan posisi.
- Zoom: viewport tidak memakai user-scalable=no/maximum-scale dan teks
  memakai `touch-action: pan-y pinch-zoom`, jadi cubit-zoom tetap bekerja;
  geser horizontal ditangani pembaca.
- Landscape layar pendek: kolom lebih lebar (820px, berdampingan 1100px),
  judul dan ornamen dipadatkan, teks boleh lebih besar.
- Panel ikon, mode berdampingan/Arab, daftar isi, dan katalog tidak berubah;
  daftar isi tidak memakai mode halaman (tidak punya `.text`).
- Aksesibilitas: tombol berlabel, halaman tersembunyi memakai atribut
  `hidden` + `aria-hidden`, fokus pindah ke paragraf pertama saat memakai
  keyboard, animasi geser mati pada prefers-reduced-motion.

## Kunci validator

tools/validate.mjs menolak hilangnya mode geser, penyimpanan posisi,
repaginasi, pinch-zoom, bilah halaman, dan pemblokiran zoom di generator.

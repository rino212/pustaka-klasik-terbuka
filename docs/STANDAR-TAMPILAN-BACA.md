# Standar Tampilan Baca — Seperti Buku

Prinsip utama: **halaman baca terasa seperti halaman buku**. Sederhana, tetapi menarik.
Segala hal selain teks bacaan disembunyikan di balik ikon yang diketuk untuk membuka,
agar tidak mengganggu pengalaman membaca yang sesungguhnya.

## Aliran utama (yang terlihat saat halaman dibuka)

- Kolom teks sempit yang nyaman (±680 px), latar kertas krem lembut atau gelap hangat.
- Tipografi serif buku, jarak baris lega, paragraf mengalir kontinu dengan indentasi
  halus; huruf awal besar (drop cap) dan ornamen kecil ❦ di awal bab.
- Judul bab elegan di tengah, garis progres sangat tipis di tepi atas.
- **Tidak ada** kartu/kotak per paragraf, border besar, pill ID paragraf, pill pembicara,
  label bahasa berulang, label status/metadata panjang, kotak pengantar, atau kotak selesai.
- ID paragraf tetap ada di HTML/data untuk rujukan; di desktop nomor kecil hanya muncul
  di margin saat paragraf disorot/difokus, dan tersembunyi di ponsel.
- Dialog: nama pembicara hanya small-caps kecil sebaris di awal ucapan bila berganti
  pembicara. Surat/kutipan tampil sebagai kutipan buku yang halus.
- Mode bahasa: Bahasa Indonesia mengalir seperti buku (bawaan). Berdampingan: teks asli
  lebih kecil, miring, dan redup tanpa label berulang (dua kolom di desktop, bertumpuk
  di ponsel). Teks asli saja mengalir seperti buku.
- Navigasi bab sebelumnya/berikutnya di akhir bab sebagai tautan buku sederhana.

## Ikon untuk selain teks

Bilah ikon ringkas melayang di bawah halaman; setiap ikon diketuk untuk membuka panel:

1. Daftar isi / kembali ke katalog
2. Pengantar bab (termasuk transliterasi pada hadis)
3. Bahasa dan ukuran huruf
4. Catatan — glosarium dan catatan penerjemah, atau penjelasan hadis
5. Untuk direnungkan
6. Sumber / kolofon / takhrij dan audit hak
7. Mode gelap / terang
8. Tandai selesai

Panel tertutup secara bawaan, dapat ditutup dengan tombol ×, ketukan di luar panel,
atau tombol Esc. Ikon memakai SVG sederhana dengan label aksesibel; target sentuh
minimal ±44 px; animasi menghormati `prefers-reduced-motion`.

## Hadis dan teks Arab

Teks Arab berharakat (font Scheherazade New lokal) dan terjemahannya adalah isi utama
yang mengalir seperti buku. Transliterasi, penjelasan per frasa, pelajaran untuk
pelajar muda, refleksi, takhrij, dan catatan sumber masuk panel ikon.

## Aksen yang boleh

Ornamen ❦, garis emas tipis, aksen teal/emas yang hemat, transisi panel yang halus.
Menarik boleh; ramai tidak.

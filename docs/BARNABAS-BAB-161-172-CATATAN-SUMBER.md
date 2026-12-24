# Injil Barnabas Bab 161–172 (CLXII–CLXXIII) — catatan sumber

Basis pola: staging `barnabas149160-fisal305324-staging` (commit ecd149a menurut brief; katalog 25; Barnabas Bab 1–160; Al-Fisal 1.1–1.324). Keluaran disiapkan terpisah di `workspace/projects/barnabas161172-work/` sebagai cermin akar repo untuk dioverlay ke staging gabungan; staging basis tidak diubah, Al-Fisal tidak disentuh, tidak push, tidak verifikasi live.

Sumber Italia: ejaan lama naskah Wina Cod. 2662 sebagaimana ditranskripsikan dalam edisi Lonsdale & Laura Ragg, *The Gospel of Barnabas* (Oxford: Clarendon Press, 1907), teks Archive.org `gospelbarnabas00ragggoog_djvu.txt` (https://archive.org/stream/gospelbarnabas00ragggoog/gospelbarnabas00ragggoog_djvu.txt) — sumber yang sama dengan bab-bab sebelumnya. Salinan OCR itu pada rentang ini menduplikasi halaman 376–379 dan melompati halaman Italia 386, sehingga bacaan disilangkan dengan dua salinan OCR Archive.org edisi yang sama (`the-gospel-of-barnabas-italian-text-and-english-translation` dan `thegospelofbarn00unknuoft`, yang terakhir berurutan bersih pada halaman 378–396). Terjemahan Indonesia dibuat langsung dari Italia; Inggris Ragg hanya pembanding batas bab/makna dan tidak disalin (Laura Ragg wafat 3 Januari 1962, hak terjemahan Inggris di Indonesia mungkin sampai akhir 2032). Field `paragraphs[].english` mengikuti pola lama proyek: isinya teks Italia, bukan Inggris; mode bahasa “Teks Italia” via `original_language` {code: it, label: Teks Italia}.

Penomoran proyek satu di bawah numeral tercetak Ragg terverifikasi berurutan dari sumber: 161=CLXII … 172=CLXXIII; bab berikutnya CLXXIV (Bab 173, mulai halaman Italia 398). Judul OCR Italia: 161 CLXIIa., 162 CLXIIIb., 163 CLXIV<*., 164 CLXV*., 165 CLXVId., 166 CLXVII f., 167 CLXVIII e., 168 CLXIXX, 169 tidak terbaca, 170 CLXXId, 171 CLXXIIb., 172 tidak terbaca; yang rusak/hilang dipulihkan dari urutan dan halaman Inggris berhadapan dan dicatat di `translator_notes[1]` tiap JSON. Bacaan Italia belum dikolasi foto naskah Wina; daftar OCR ragu token-per-token ada di catatan penerjemah tiap bab.

Sejarah jujur dan pagar isi per bab ada di intro/kolofon tiap bab: teks apokrif yang keasliannya diperdebatkan, naskah Italia akhir abad ke-16 Wina Cod. 2662, naskah Spanyol hilang dengan salinan parsial abad ke-18 di Sydney, isi 222 bab, bukan bukti tulisan Barnabas abad ke-1, ahli menilai penyusunan akhir Abad Pertengahan atau awal zaman modern, sebutan dalam Dekret Gelasian belum terbukti kitab yang sama, edisi Arab 1908 diterjemahkan dari bahasa Inggris Ragg, tidak diklaim Injil asli. Label “Draf AI disunting Ren”; lisensi terjemahan menunggu keputusan proyek. Satu paragraf sejajar Italia–Indonesia per bab, glosarium/catatan kata/renungan masing-masing 3, field JSON identik templat Bab 160 (termasuk sort_order/toc_label/kicker_label/nav_label = Bab N).

Total 2.873 kata Italia / 2.598 kata Indonesia. Cetak Italia halaman 378–396 (Inggris 379–397).

| Bab | Numeral | Kata IT | Kata ID | Halaman Italia (Inggris) | Judul/tema | Penanda pagar khusus |
|---|---|---:|---:|---|---|---|
|161|CLXII|155|147|378, 380 (379, 381)|Gempa Bumi: Allah Bukan Pembuat Kejahatan dan Janji soal Predestinasi|Gempa seketika mengesahkan ucapan; istilah predestinasi|
|162|CLXIII|204|192|380 (381)|Di Bawah Pohon Kurma: Predestinasi Hanya Dikenal Jelas oleh Muhammad|Nama Muhammad eksplisit, awan putih belas kasihan — penanda sesudah abad ke-7|
|163|CLXIV|398|358|380, 382, 384 (381, 383, 385)|Predestinasi Farisi Ditolak: Kehendak Bebas dan Perintah Dekat di Hati|Predestinasi dosa dinisbatkan Farisi; kutuk lidah/tangan; Ulangan 30 bergema|
|164|CLXV|238|236|384 (385)|Allah Tidak Menghendaki Kematian Pendosa: Orang Pilihan Dapat Gugur|Kutipan Yehezkiel dinisbatkan Yoel; Hosea via rangka pilihan/tertolak|
|165|CLXVI|238|218|384, 386 (385, 387)|Belas Kasihan dan Pengerasan Firaun: Predestinasi Beralas Hukum dan Kehendak Bebas|Lumpur dihina roh menempati tempat roh yang dibuang|
|166|CLXVII|293|259|386, 388 (387, 389)|Cara Predestinasi Tersembunyi: Empat Unsur dan Allah yang Tersembunyi|Bumi di atas air, empat unsur; Kebijaksanaan dinisbatkan Salomo; keturunan utusan Allah|
|167|CLXVIII|130|113|388, 390 (389, 391)|Kitab seperti Cermin Jernih Turun ke Hati Yesus|Kitab/Injil keluar dari mulut sampai selesai lalu diangkat|
|168|CLXIX|385|332|390, 392 (391, 393)|Kemuliaan Firdaus: Kenikmatan Tak Berakhir dan Segenggam Tanah|Daud melihat dengan jiwa ditarik; Yesaya 64:4 via 1 Korintus 2:9|
|169|CLXX|115|106|392 (393)|Allah Sendiri Menjadi Upah Hamba yang Setia|Upah seolah Allah setara; bahasa mistik|
|170|CLXXI|160|148|392, 394 (393, 395)|Hadiah Herodes: Satu Keping bagi Orang Miskin, Seluruh Hidup bagi Hamba|Baron kesayangan, keping minuti|
|171|CLXXII|78|72|394 (395)|Sebutir Pasir Laut Dibanding Pemberian Firdaus|Hiperbola pasir laut melawan pemberian raja-raja|
|172|CLXXIII|479|417|394, 396 (395, 397)|Kelimpahan Firdaus dan Tubuh yang Dibangkitkan seperti Adam|Ons menjadi sepuluh ratus ribu beban; daging seperti Adam sebelum berdosa|

OCR ragu/pemulihan khusus (daftar lengkap per bab di `translator_notes[1]`):

- Bab 161: `uie`→`ui he`, `affato`→`ha fato`, `DIG`→`DIO`.
- Bab 162: `ass petano`→`asspetano`, `difenderano` dan `pieno` dipertahankan apa adanya menurut naskah.
- Bab 163: `mia`→`mi ha`, `cne JQ nomo`→`che lo homo`, `predestinate` dipertahankan; konstruksi predestinasi/kekejian kabur dicatat apa adanya.
- Bab 164: `scernisse/scerniria` (mengejek) dan `uello` dipertahankan sangat ragu.
- Bab 165: `chonossi` dan `uita` dipertahankan sangat ragu; `talmete`→`talmente`.
- Bab 166: `chorae`→`chome`, `uio deto`→`ui ho deto`.
- Bab 168: `ritornato` berulang dalam OCR dibaca satu kali; `abe`, `uelle mosstrete`, `hiuui`, `fratuossa` dipertahankan sangat ragu.
- Bab 169 dan 172: judul Italia tidak terbaca OCR, dipulihkan dari urutan dan halaman Inggris 393/395.
- Bab 170: `heui`→`he ui`, `elgia he`→`elgi ha` menurut maksudnya.
- Bab 172: `intuna`→`in una`, `chonsiderate`→`chonssiderate`, `elgi iusto` dipertahankan sangat ragu.

Metadata/katalog: buku Bab 1–172, berikutnya Bab 173; katalog Barnabas status Bab 1–172, `upload_order` 70 (basis Barnabas 68, Al-Fisal 69; Al-Fisal baru akan 71 oleh agen lain — saat overlay gabungan, ambil entri Barnabas dari `content/catalog.json`/`data/books.json` di sini agar entri Al-Fisal baru tidak regresi). Kartu katalog, populer 5+5, daftar 15/halaman, footer Syamil Pustaka, admin Worker, reader, dan hero tidak diubah; halaman `baca/*.html`, `index.html`, dan `assets/app.js` adalah hasil `tools/build.mjs` sesudah overlay.

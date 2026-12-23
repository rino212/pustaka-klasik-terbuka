# Shaid al-Khatir — Khathirah 146–182

Paket kumulatif Khathirah 146–182 dibangun di atas basis `main` terbaru bc1e025 (*Kharmides* Bab 1–2 hidup, *Shaid al-Khatir* Muqaddimah + Khathirah 1–145, katalog kartu ringkas tanpa pill). ZIP lama 146–165 tidak tersedia lagi di lingkungan pengerjaan (hanya brief yang tersisa), sehingga seluruh 37 unit ditulis ulang dari sumber dengan standar yang sama — bukan mengimpor ZIP lama. Katalog dinaikkan menjadi Muqaddimah dan Khathirah 1–182; entri buku lain tidak berubah (perbandingan katalog: hanya `shaid-al-khatir` yang berubah). Label unit baru: "Draf AI yang disunting Ren, belum ditinjau ahli independen."; lisensi terjemahan menunggu keputusan proyek (label katalog/metadata `main` "Draf AI yang disunting Ren" tetap dipertahankan pada katalog sesuai keputusan sebelumnya).

Sumber acuan: edisi Dar al-Qalam Damaskus cetakan pertama 1425 H/2004 M (penyunting Hasan as-Samahi Suwaidan), Maktabah Syamilah shamela.ws/book/12028. Semua halaman /344–/435 dibuka langsung satu per satu dalam pengerjaan ini tanpa terkena 429 — 92 halaman, jeda ±9 detik antar permintaan. Judul tiap khathirah buatan penyunting (penulis hanya membuka dengan fashl); harakat pelengkapan editorial; catatan kaki penyunting tidak disalin. Terjemahan dan syarah tulisan baru proyek.

| Rentang | Jumlah | Halaman Syamilah | Kata syarah min–maks |
|---|---:|---|---|
| 146–155 | 10 | /344–/362 | 676–717 |
| 156–165 | 10 | /363–/384 | 658–722 |
| 166–175 | 10 | /385–/412 | 662–727 |
| 176–182 | 7 | /413–/422 | 671–691 |

Semua unit minimum 650 kata (hitungan validator: global + penjelasan frasa + benefits + youth + misconceptions). Generator 361 berkas; validator lulus; `--check` idempoten.

## Kasus khusus

- Khathirah 163: pada Syamilah /379 hanya memuat judul + kalimat pertama; kelengkapannya ditetapkan dari transkripsi terindeks edisi pembanding (frasa demi frasa terverifikasi: 'فأما أصل الدخل في العلم والاعتقاد فمن الفلسفة' s.d. 'والوزير عند الحادثة') — dinyatakan terbuka di source_audit unit, tidak digabung diam-diam.
- Khathirah 178: 'fashl yang diputihkan bila cita-cita tercapai' — fashl tetap berisi pada edisi acuan (pertanda cita-cita penulis tak tercapai sebelum wafatnya 597 H); dicatat sebagai fitur historis.
- Khathirah 186 (judul Syamilah menyatak '٨٦١-' dicetak dengan nomor paragraf, bukan ١٨٦): identifikasi via urutan TOC dan tetangga (kh185 mulai /430, kh187 mulai /435) — tidak dikerjakan pada paket ini.
- Varian Syamilah dibanding pembanding dicatat per unit di `source_audit.text_basis`.

## Takhrij penting pada rentang ini

- Hadis Ka'bah (kh167): sahih — al-Bukhari 1583, Muslim 1333.
- Hadis 'jiwamu punya hak' (kh152): sahih — Salman/Abu Darda, al-Bukhari 6137 (lafaz varian dicatat).
- Hadis Ibnu Ubay 'jangan sampai dikatakan Muhammad membunuh sahabatnya' (kh168): sahih — al-Bukhari 3518, Muslim 2584.
- 'Salat siang itu bisu' (kh162): tidak sahih sebagai marfu' — Ibnu Abi Syaibah 3664-3665 mauquf; an-Nawawi menyebutnya tidak berdasar (catatan kaki edisi).
- 'Niat orang beriman lebih sampai dari amalnya' (kh165, 170): dhaif sebagai hadis marfu', masyhur sebagai atsar — dicatat jujur, tidak diklaim sahih.
- 'Agama kokoh, masukilah dengan lembut' (kh171): jalur diperselisihkan (al-Baihaqi; sebagian jalur lemah) — dicatat apa adanya.
- Riwayat 'jumlah hadis sahih 700.000' (kh175): penulis menafsirkan sebagai jalur (thuruq) bukan matn — analisis metodologi dicatat sebagai pendapat penulis.
- Hadis 'setiap orang dimudahkan...' (judul kh180): masyhur dua Sahih, tetapi tidak termuat dalam matn fashl — dicatat jujur di source_audit.
- Kisah al-Hallaj (kh160), Ibn ar-Rawandi (kh153), Katsir puasa 40 hari (kh162): menukilan penulis tanpa sanad; status dicatat jujur ('belum terverifikasi sumber primernya dalam pemeriksaan ini').
- Ungkapan/kisah tanpa nama (Malik 'tidak tahu' kh147, zahid roti kering kh158, dll.): dicatat sebagai atsar masyhur; sanad tidak diperiksa.

## Belum terverifikasi

Harakat kata demi kata (editorial, belum ditinjau ahli independen), sebagian nisbah syair/atsar tanpa sanad, tahqiq Amir bin Ali Yasin tidak dibuka langsung. Total kitab sekitar 373 khathirah (edisi lain 372). Khathirah 183 mulai Syamilah /423 ('العاقل من يحفظ جانب الله') — tidak dikerjakan pada paket ini; sisa 183–373 menunggu tranche berikutnya. Khathirah 186 pada Syamilah dicetak dengan nomor paragraf '٨٦١-' (bukan '١٨٦-') — periksa saat mengerjakan 186.

## Audit Ren atas Khathirah 167–182 (staging basis 498c918)

Hanya unit baru 167–182 yang diimpor ke staging; unit 146–166 paket ini TIDAK diimpor karena meregresi unit staging (label dan isi lebih pendek). Label kualitas unit baru dibetulkan dari "Draf AI yang disunting Muse" menjadi "Draf AI yang disunting Ren, belum ditinjau ahli independen." Katalog/README/ROADMAP tidak diubah di staging (parent yang menggabung); metadata buku hanya ditambah entri 167–182 dan rentang 1–182.

Verifikasi matn: halaman Syamilah shamela.ws/book/12028/388 sampai /422 dibuka langsung satu per satu dalam audit ini (35 halaman, tanpa 429), mencakup Khathirah 167–182 (cetak Dar al-Qalam hlm. 245–266) dan awal 183 sebagai penanda akhir. Koreksi substansi utama: 167 mengembalikan kalimat Ahmad bin Hanbal tentang dua rakaat sebelum Magrib yang hilang, membetulkan sapaan "ya amir al-mu'minin" dan al-khalwah; 168–182 membetulkan sejumlah harakat/kata (antara lain dual al-khalfān 170, tasta‘biduhu 172, an-nisyān 173, la ghafartu laka 174, kalimat fantaqā minhā 175, nama Ishaq bin adh-Dhaif 182), terjemahan yang garbled/sanitasi, nomor halaman cetak pada source_audit/quotation_audit (171–182), judul 171 (mughālathah = pengelabuan diri, bukan "menyenangkan"), 176, dan 178. Boilerplate penutup syarah dan benefits generik diganti isi khas unit; transliterasi placeholder dibersihkan.

Pagar ditambah/ditegaskan: 167 sebutan awam bukan izin merendahkan; 169 jariyah konteks perbudakan zamannya; 172 norma istri/budak, pukul anak, dan medis klasik tidak dijadikan teladan/nasihat masa kini; 174 dan 180 kecemasan/putus asa berkepanjangan diarahkan ke bantuan tepercaya/profesional, bukan vonis iman atau "dibenci Allah"; 177 hukuman disebut sebagai akibat zamannya, bukan main hakim; 182 kritik bukan takfir pribadi. Takhrij: hadis Ka'bah dan Ibnu Ubay sahih (Bukhari-Muslim), hadis "agama kokoh" 171 jalurnya diperselisihkan/lemah sebagian, "niat mukmin" 170 dhaif sebagai marfu', hadis judul 180 sahih muttafaq ‘alaih tetapi tidak ada dalam matn, ayat 180/182 dan isyarat 181 dicatat apa adanya; atsar/syair tanpa sanad dinyatakan belum dibuka sumber primernya.

Kata syarah 167–182 sesudah audit (hitungan global+frasa+benefits+youth+misconceptions) semua di atas 650. Keterbatasan: harakat editorial belum ditinjau ahli independen; sebagian nisbah syair/atsar tanpa sanad; tahqiq pembanding tidak dibuka langsung dalam audit ini.

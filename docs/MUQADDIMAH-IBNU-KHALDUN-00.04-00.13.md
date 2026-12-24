# Muqaddimah Ibnu Khaldun MUK-00.04–00.13 — Audit Paket

Paket pengisian celah contoh pola: 10 unit baru mengisi halaman sela muqaddimah penulis edisi Dar al-Fikr (Syamilah book/12320, seq = halaman cetak − 2) halaman cetak 6–29 berurutan tanpa celah/tumpang tindih antarunit. ID unit menyisip sesudah MUK-00.03 secara ID fasal 0, tetapi isinya mulai halaman 6; urutan baca sebenarnya MUK-00.01 → … → MUK-00.23 → MUK-01.01. Contoh pola lama: MUK-00.01 hlm. 5, 00.02 potongan hlm. 10, 00.03 hlm. 13, 01.01 hlm. 54–55, 01.02 hlm. 55–56.

| Unit | Judul editorial | Halaman cetak | Syarah (kata, rumus validator) |
|---|---|---:|---:|
| MUK-00.04 | Sejarah di Permukaan dan di Kedalaman: Lahirnya Kritik Penukilan | 6–7 | 931 |
| MUK-00.05 | Dari Taklid dan Ringkasan Kosong menuju Kitab Sebab-Akibat | 8–9 | 896 |
| MUK-00.06 | Persembahan Kitab, Kerendahan Hati, dan Perpustakaan al-Qarawiyyin | 10–12 | 864 |
| MUK-00.07 | Menguji Angka Pasukan: Enam Ratus Ribu Bani Israil | 13–15 | 867 |
| MUK-00.08 | Tabiat Pembesaran Angka dan Kisah Tababi'ah yang Mustahil | 16–18 | 862 |
| MUK-00.09 | Iram Dzati al-'Imad dan Awal Kisah al-'Abbasah–Ja'far | 19–20 | 856 |
| MUK-00.10 | Sebab Sebenarnya Jatuhnya Barmakiyah: Dominasi atas Negara | 21–22 | 901 |
| MUK-00.11 | Syair yang Menyalakan Kecemburuan dan Pembelaan ar-Rasyid | 23–24 | 879 |
| MUK-00.12 | Nabidz, Yahya bin Aktsam, dan Fitnah terhadap Ulama | 25–26 | 905 |
| MUK-00.13 | Kisah Zanbil, Keteladanan Palsu, dan Nasab Fatimiyah | 27–29 | 885 |

Pembagian halaman: 00.04=6–7, 00.05=8–9, 00.06=10–12, 00.07=13–15, 00.08=16–18, 00.09=19–20, 00.10=21–22, 00.11=23–24, 00.12=25–26, 00.13=27–29. Tumpang tindih contoh pola ditangani terbuka: MUK-00.06 tidak mengulang potongan penamaan kitab MUK-00.02 di hlm. 10 (mengambil awal hlm. 10 dan kelanjutan hlm. 11–12); MUK-00.07 hanya menyebut judul bab hlm. 13 yang sudah utuh di MUK-00.03, isinya kelanjutan hlm. 14–15. Lompatan dalam unit ditandai [...] terbuka; batas halaman dinyatakan di intro dan source_audit tiap unit.

Sumber: https://shamela.ws/book/12320/4 sampai /27 (seq 4–27, hlm. 6–29) semuanya benar-benar dibuka langsung dalam pengerjaan ini; tidak ada 429 dan tidak dipakai cermin/cuplikan pengganti. shamela_urls tiap unit hanya URL halamannya sendiri. Catatan kaki modern tidak disalin. Matn domain publik; terjemahan Indonesia dan syarah tulisan baru eksplisit; harakat editorial belum ditinjau ahli independen.

Standar tiap unit: phrase_sections tepat 6 dengan arabic_phrase substring persis arabic_vocalized termasuk harakat; benefits 7; youth_application 4; misconceptions 5; references ≥3; lessons_for_youth 5; reflection_questions tepat 3; syarah 850–1000 kata rumus validator (global_meaning+phrase_sections+benefits+youth_application+misconceptions). Label kualitas persis "Draf AI disunting Ren, belum ditinjau ahli independen." Lisensi persis "Lisensi terjemahan dan syarah menunggu keputusan proyek."

Audit penting: angka 600.000 Bani Israil, Qadisiyah 120.000 vs 60.000, 70 jiwa/220 tahun, pasukan Sulaiman 12.000/1.400 kuda, umur Syaddad 900/bangun 300 tahun, 25 pemimpin Barmakiyah, sejuta dirham, 100 rakaat ar-Rasyid, dan negara Fatimiyah ±270 tahun semuanya dilabeli nukilan/klaim dan dinilai kritis dalam quotation_audit; klaim Taurat/Injil dan Israiliyyat dicatat sebagai klaim penulis/tradisi. Hadis Fatimah di MUK-00.13 dicatat makna serupa riwayat al-Bukhari-Muslim dengan redaksi berbeda. Pagar tiap syarah relevan: 'ashabiyyah/siklus bukan hukum mutlak/ramalan; generalisasi suku/bangsa/iklim kontekstual bukan vonis/diskriminasi, hak warga utuh; perbudakan/jizyah/hudud/kekerasan historis (nakbah, perang, penaklukan) bukan izin masa kini; bukan fatwa (termasuk nabidz); koreksi sains/sejarah modern hormat.

Metadata: entri-metadata-00.04-00.13.json berisi daftar {id,number,status,title_arabic,title_id} per unit; contoh pola yang tersedia adalah entri tingkat fasal (MUK-00 number 0, MUK-01 number 1), maka untuk entri unit ini dipakai id unit dan number=unit_number (4–13) agar tiap unit terdaftar; Ren menyesuaikan bila generator mengharapkan entri fasal saja.

Belum terverifikasi: harakat editorial dan terjemahan belum ditinjau ahli independen; angka/kisah kuno tidak diverifikasi arkeologi; nasab Fatimiyah tetap diperselisihkan; tidak ada pemeriksaan cetakan fisik Dar al-Fikr, hanya Syamilah. Jangan unggah langsung ke main; Ren mengaudit, menggabungkan, menjalankan validator/build-check, lalu mengunggah.

## Koreksi audit Ren (penggabungan 00.04–00.23)
Judul fasal Arab diberi harakat penuh, hak domain publik 808 H serta acuan Bulaq/Quatremère dinyatakan di tiap unit, dan pagar teori sosial-historis/'ashabiyyah-bukan-rasisme ditambahkan ke intro tiap unit. Unit adalah potongan berelipsis [...], bukan matn utuh halamannya; urutan ID 00.01–00.23 bukan urutan halaman murni karena contoh 00.02/00.03 mendahului pengisian celah konteksnya (00.06/00.07).
